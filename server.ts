import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Reduce framework fingerprinting and apply baseline browser security headers.
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  res.setHeader("Cache-Control", "no-store");
  next();
});

// This endpoint accepts text configuration only; large bodies are not required.
app.use(express.json({ limit: "64kb", strict: true }));
app.disable("etag");

// In-memory per-IP limiter for the image-generation endpoint. This protects
// a single Express instance from accidental loops and basic quota abuse.
const previewRateLimits = new Map<string, { count: number; resetAt: number }>();
const previewRateLimit = (
  req: import("express").Request,
  res: import("express").Response,
  next: import("express").NextFunction
) => {
  const now = Date.now();
  const clientIp = req.ip || req.socket.remoteAddress || "unknown";
  const current = previewRateLimits.get(clientIp);

  if (!current || now >= current.resetAt) {
    previewRateLimits.set(clientIp, { count: 1, resetAt: now + 60_000 });
  } else if (current.count >= 8) {
    res.setHeader("Retry-After", Math.ceil((current.resetAt - now) / 1000).toString());
    return res.status(429).json({
      success: false,
      error: "Too many preview requests. Please try again in a minute.",
    });
  } else {
    current.count += 1;
  }

  if (previewRateLimits.size > 5000) {
    for (const [ip, entry] of previewRateLimits) {
      if (entry.resetAt <= now) previewRateLimits.delete(ip);
    }
  }

  next();
};

// Initialize Gemini Client. The credential must be supplied through the hosting
// provider's encrypted environment/secrets store. Never commit a real API key.
const geminiApiKey = process.env.GEMINI_API_KEY || "";
const ai = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: {
        headers: {
          "User-Agent": "gifthubworld-server",
        },
      },
    })
  : null;

// Fallback high-res studio images in case API is unavailable or quota is exceeded
const FALLBACK_STUDIO_IMAGES: Record<string, string> = {
  rose: "./assets/images/bouquet_romantic_roses_1790272159677.jpg",
  peony: "./assets/images/bouquet_bridal_1791794787656.jpg",
  lily: "./assets/images/bouquet_sympathy_lilies_1790272187494.jpg",
  hydrangea: "./assets/images/bouquet_newborn_baby_1791795252415.jpg",
  ranunculus: "./assets/images/bouquet_festival_special_1791795274318.jpg",
  eucalyptus: "./assets/images/bouquet_seasonal_wildflowers_1790272175129.jpg",
  default: "./assets/images/bouquet_surprise_gift_1791795336071.jpg",
};

/**
 * Endpoint to generate a photorealistic preview of a custom flower arrangement
 */
app.post("/api/generate-bouquet-preview", previewRateLimit, async (req, res) => {
  // This backend is intended for the configured website origin only.
  // Set APP_URL to the exact production origin (scheme + hostname, no path).
  const configuredOrigin = process.env.APP_URL;
  const requestOrigin = req.get("origin");
  if (configuredOrigin && requestOrigin) {
    try {
      if (new URL(requestOrigin).origin !== new URL(configuredOrigin).origin) {
        return res.status(403).json({ success: false, error: "Request origin is not allowed." });
      }
    } catch {
      return res.status(403).json({ success: false, error: "Invalid request origin." });
    }
  }
  try {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ success: false, error: "Invalid preview request." });
    }

    const safeText = (value: unknown, fallback: string, maxLength: number): string => {
      if (typeof value !== "string") return fallback;
      return value.trim().replace(/[\\u0000-\\u001f\\u007f]/g, " ").slice(0, maxLength) || fallback;
    };

    const wrapValue = body.wrap && typeof body.wrap === "object" ? body.wrap.name : body.wrap;
    const ribbonValue = body.ribbon && typeof body.ribbon === "object" ? body.ribbon.name : body.ribbon;
    const wrapName = safeText(wrapValue, "Rustic Kraft Paper", 80);
    const ribbonName = safeText(ribbonValue, "Champagne Satin", 80);
    const styleName = safeText(body.style, "Classic Dome", 80);
    const stemsSummary = safeText(body.stemsSummary, "Artisanal hand-tied seasonal flowers", 1200);

    const flowersList = Array.isArray(body.flowersList)
      ? body.flowersList.slice(0, 25).map((entry: unknown) => {
          const flower = entry && typeof entry === "object" ? entry as Record<string, unknown> : {};
          const count = typeof flower.count === "number" && Number.isFinite(flower.count)
            ? Math.max(0, Math.min(100, Math.floor(flower.count)))
            : 0;
          return { name: safeText(flower.name, "", 50), count };
        }).filter((flower: { name: string; count: number }) => flower.name.length > 0 && flower.count > 0)
      : [];

    const rawTotalStems = body.totalStems;
    const totalStems = typeof rawTotalStems === "number" && Number.isFinite(rawTotalStems)
      ? Math.max(1, Math.min(100, Math.floor(rawTotalStems)))
      : "multiple";

    const flowerDetails = stemsSummary;

    // Detailed prompt crafted for botanical realism
    const prompt = `A breathtaking photorealistic professional florist studio photograph of a bespoke luxury hand-tied flower bouquet.
Composition: ${flowerDetails}, total ${totalStems || "multiple"} fresh natural stems.
Arrangement silhouette style: ${styleName}.
Wrapping: Artfully wrapped in premium ${wrapName} with crisp tailored folds.
Ribbon: Fastened with a luxurious trailing ${ribbonName} ribbon and delicate bow.
Lighting & Setting: Soft diffused morning atelier sunlight, warm Parisian florist workshop background, shallow depth of field, 8k resolution, crisp floral textures, dewdrops on petals, vibrant natural botanical colors, hyper-realistic, no artificial plastic look.`;

    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.1-flash-lite-image",
          contents: {
            parts: [{ text: prompt }],
          },
          config: {
            imageConfig: {
              aspectRatio: "3:4",
            },
          },
        });

        const candidates = response.candidates;
        if (candidates && candidates.length > 0 && candidates[0].content?.parts) {
          for (const part of candidates[0].content.parts) {
            if (part.inlineData && part.inlineData.data) {
              const mime = part.inlineData.mimeType || "image/png";
              const imageUrl = `data:${mime};base64,${part.inlineData.data}`;
              return res.json({
                success: true,
                imageUrl,
                isAiGenerated: true,
                prompt,
              });
            }
          }
        }
      } catch (geminiError: any) {
        console.warn("Gemini image generation warning, falling back to curated atelier render:", geminiError?.message || geminiError);
      }
    }

    // Determine the most prominent flower in the user's recipe
    let dominantFlowerId = "default";
    if (Array.isArray(flowersList) && flowersList.length > 0) {
      const sorted = [...flowersList].sort((a, b) => (b.count || 0) - (a.count || 0));
      const topName = sorted[0]?.name?.toLowerCase() || "";
      if (topName.includes("rose")) dominantFlowerId = "rose";
      else if (topName.includes("peony")) dominantFlowerId = "peony";
      else if (topName.includes("lily")) dominantFlowerId = "lily";
      else if (topName.includes("hydrangea")) dominantFlowerId = "hydrangea";
      else if (topName.includes("ranunculus")) dominantFlowerId = "ranunculus";
      else if (topName.includes("eucalyptus")) dominantFlowerId = "eucalyptus";
    }

    const fallbackImage = FALLBACK_STUDIO_IMAGES[dominantFlowerId] || FALLBACK_STUDIO_IMAGES.default;

    return res.json({
      success: true,
      imageUrl: fallbackImage,
      isAiGenerated: false,
      message: "Studio atelier realistic composition ready",
    });
  } catch (error: any) {
    console.error("Error in generate-bouquet-preview endpoint:", error?.message || error);
    return res.status(500).json({
      success: false,
      error: "Unable to generate custom preview at this moment. Please try again.",
    });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Start server with Vite middleware in dev or static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Boutique server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
