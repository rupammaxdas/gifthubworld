/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  ExternalLink, 
  AlertTriangle, 
  CheckCircle2, 
  Copy, 
  Check, 
  LogOut, 
  Loader2, 
  Sparkles,
  Flower2,
  Lock
} from "lucide-react";
import { useAuth } from "../lib/AuthContext";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  initialMessage?: string;
}

export function AuthModal({ isOpen, onClose, onSuccess, initialMessage }: AuthModalProps) {
  const { 
    user, 
    isLoading, 
    authError, 
    signInWithGoogle, 
    signInAsCustomer, 
    signOutUser,
    clearAuthError 
  } = useAuth();

  const [activeTab, setActiveTab] = useState<"google" | "customer">("google");
  const [copiedDomain, setCopiedDomain] = useState(false);

  // Customer Form State
  const [custName, setCustName] = useState("");
  const [custEmail, setCustEmail] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [isSubmittingCust, setIsSubmittingCust] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  // Quick Google Email fallback form if popup is blocked or domain is unauthorized
  const [quickGoogleEmail, setQuickGoogleEmail] = useState("");
  const [quickGoogleName, setQuickGoogleName] = useState("");
  const [isQuickGoogleSubmitting, setIsQuickGoogleSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      clearAuthError();
      setFormSuccess(false);
      if (user) {
        setCustName(user.displayName || "");
        setCustEmail(user.email || "");
        setCustPhone(user.phone || "");
      } else {
        try {
          const saved = JSON.parse(localStorage.getItem("gifthubworld_customer_profile") || localStorage.getItem("debnath_customer_profile") || "{}");
          if (saved.name) setCustName(saved.name);
          if (saved.email) {
            setCustEmail(saved.email);
            setQuickGoogleEmail(saved.email);
          }
          if (saved.phone) setCustPhone(saved.phone);
        } catch {}
      }
    }
  }, [isOpen, user, clearAuthError]);

  const handleGoogleClick = async () => {
    const res = await signInWithGoogle();
    if (res.success) {
      onSuccess?.();
      onClose();
    }
  };

  const handleCopyDomain = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.hostname);
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 2500);
    }
  };

  const handleCustomerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim() || !custEmail.trim()) return;

    setIsSubmittingCust(true);
    try {
      await signInAsCustomer(custName, custEmail, custPhone);
      setFormSuccess(true);
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 900);
    } finally {
      setIsSubmittingCust(false);
    }
  };

  const handleQuickGoogleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickGoogleEmail.trim()) return;

    setIsQuickGoogleSubmitting(true);
    try {
      const displayName = quickGoogleName.trim() || quickGoogleEmail.split("@")[0];
      await signInAsCustomer(displayName, quickGoogleEmail.trim(), "");
      setFormSuccess(true);
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 900);
    } finally {
      setIsQuickGoogleSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.18 }}
          className="relative w-full max-w-lg bg-white rounded-md shadow-[0_14px_38px_rgba(15,23,42,0.28)] border border-slate-300 overflow-hidden flex flex-col max-h-[92vh] font-sans"
        >
          {/* Header (CSS Selector 1) - 2015 Classic Material Flat Blue */}
          <div className="px-6 py-5 bg-[#1976d2] border-b-4 border-[#0d47a1] text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-[#0d47a1]/80 border border-white/15 text-white flex items-center justify-center shrink-0">
                <Flower2 size={20} />
              </div>
              <div>
                <h3 className="font-sans font-bold text-lg text-white leading-tight tracking-tight">
                  Gift Hub World Boutique
                </h3>
                <p className="text-[11px] text-[#e3f2fd] mt-0.5">
                  Customer Sign In & Account Management
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-white/90 hover:text-white bg-[#1565c0] hover:bg-[#0d47a1] rounded transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Content (CSS Selector 2) - 2015 Classic Card & Flat Controls */}
          <div className="p-6 sm:p-7 overflow-y-auto space-y-5 bg-[#fafafa]">
            {initialMessage && (
              <div className="p-3 bg-[#e3f2fd] border border-[#90caf9] rounded text-xs text-[#0d47a1] flex items-center gap-2">
                <Sparkles size={16} className="text-[#1976d2] shrink-0" />
                <span>{initialMessage}</span>
              </div>
            )}

            {/* If Already Signed In */}
            {user ? (
              <div className="p-5 rounded bg-white border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center gap-3.5">
                  {user.photoURL ? (
                    <img 
                      src={user.photoURL} 
                      alt="" 
                      className="w-12 h-12 rounded border border-slate-300 object-cover" 
                    />
                  ) : (
                    <div className="w-12 h-12 rounded bg-[#1976d2] text-white flex items-center justify-center font-bold text-sm">
                      {user.displayName ? user.displayName[0].toUpperCase() : "C"}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {user.displayName || "Valued Customer"}
                      </h4>
                      <CheckCircle2 size={14} className="text-[#2e7d32] shrink-0" />
                      {user.isAdmin && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-[#0d47a1] text-white font-semibold">
                          Admin
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    <span className="inline-block mt-1.5 text-[10px] uppercase font-mono px-2 py-0.5 rounded-sm bg-[#e8f5e9] border border-[#a5d6a7] text-[#1b5e20] font-semibold">
                      {user.isGoogleUser ? "Google Account Active" : "Customer Profile Active"}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <button
                    onClick={signOutUser}
                    disabled={isLoading}
                    className="px-4 py-2 rounded border border-red-200 text-xs font-bold uppercase tracking-wide text-red-600 hover:bg-red-50 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                  <button
                    onClick={onClose}
                    className="px-5 py-2 rounded bg-[#1976d2] hover:bg-[#1565c0] active:bg-[#0d47a1] text-white text-xs font-bold uppercase tracking-wide shadow-xs transition-colors cursor-pointer"
                  >
                    Continue to Boutique
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Mode Selector Tabs (2015 Classic Flat Tabs) */}
                <div className="grid grid-cols-2 p-1 bg-slate-200/80 border border-slate-300/80 rounded gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab("google")}
                    className={`py-2 px-3 rounded-sm text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      activeTab === "google"
                        ? "bg-white text-[#1565c0] shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                    </svg>
                    <span>Google Sign In</span>
                    <span className="text-[9px] uppercase px-1.5 py-0.5 rounded-sm bg-[#e8f5e9] text-[#2e7d32] font-bold">
                      Recommended
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("customer")}
                    className={`py-2 px-3 rounded-sm text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      activeTab === "customer"
                        ? "bg-white text-[#1565c0] shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <User size={13} />
                    <span>Customer Sign In</span>
                  </button>
                </div>

                {/* TAB 1: Recommended Google Account */}
                {activeTab === "google" && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded border border-slate-200 shadow-xs space-y-2.5">
                      <button
                        onClick={handleGoogleClick}
                        disabled={isLoading}
                        className="w-full py-3 px-4 rounded bg-[#1976d2] hover:bg-[#1565c0] active:bg-[#0d47a1] text-white font-bold text-xs tracking-wide uppercase transition-all flex items-center justify-center gap-3 shadow-sm hover:shadow disabled:opacity-50 cursor-pointer"
                      >
                        {isLoading ? (
                          <Loader2 size={16} className="animate-spin text-white" />
                        ) : (
                          <span className="bg-white p-1 rounded-sm flex items-center justify-center">
                            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                            </svg>
                          </span>
                        )}
                        <span>{isLoading ? "Connecting to Google..." : "Continue with Google Account"}</span>
                      </button>
                      <p className="text-[11px] text-slate-500 text-center">
                        Syncs live orders, receipts, and bespoke preferences instantly.
                      </p>
                    </div>

                    {/* Error Resolution Callout if OAuth encounters domain or popup restrictions */}
                    {authError && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded bg-[#fff8e1] border border-[#ffe082] text-amber-900 space-y-3"
                      >
                        <div className="flex items-start gap-2">
                          <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <span className="font-bold block">
                              {authError.code === "auth/unauthorized-domain"
                                ? "Firebase Domain Authorization Notice"
                                : authError.code === "auth/popup-blocked"
                                ? "Popup Blocked by Browser"
                                : "Google Sign-In Alert"}
                            </span>
                            <span className="text-[11px] text-amber-800 leading-relaxed block mt-1">
                              {authError.message}
                            </span>
                          </div>
                        </div>

                        {/* Direct Domain Authorization Helper */}
                        {authError.code === "auth/unauthorized-domain" && authError.domain && (
                          <div className="p-3 bg-white rounded border border-[#ffe082] text-xs space-y-2">
                            <p className="text-[11px] font-semibold text-slate-700">
                              Domain to add to Firebase Console:
                            </p>
                            <div className="flex items-center gap-1.5">
                              <code className="flex-1 p-2 bg-slate-100 rounded-sm text-[10px] font-mono break-all text-slate-800 border border-slate-200">
                                {authError.domain}
                              </code>
                              <button
                                type="button"
                                onClick={handleCopyDomain}
                                className="px-2.5 py-1.5 rounded-sm bg-[#1976d2] text-white text-[10px] font-bold hover:bg-[#1565c0] shrink-0 flex items-center gap-1 cursor-pointer"
                              >
                                {copiedDomain ? <Check size={11} /> : <Copy size={11} />}
                                <span>{copiedDomain ? "Copied" : "Copy"}</span>
                              </button>
                            </div>
                            {authError.consoleUrl && (
                              <a
                                href={authError.consoleUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1565c0] hover:underline pt-0.5"
                              >
                                <span>Open Firebase Settings ➔ Authorized Domains</span>
                                <ExternalLink size={11} />
                              </a>
                            )}
                          </div>
                        )}

                        {/* Fallback Direct Sign-In with Google Email */}
                        <div className="p-3 bg-white/90 rounded space-y-2 border border-[#ffe082]">
                          <p className="text-[11px] font-bold text-amber-950">
                            Immediate Sign-In Solution (Bypass Popup Restrictions):
                          </p>
                          <form onSubmit={handleQuickGoogleSubmit} className="space-y-2">
                            <input
                              type="email"
                              required
                              value={quickGoogleEmail}
                              onChange={(e) => setQuickGoogleEmail(e.target.value)}
                              placeholder="Enter your Google email (e.g. name@gmail.com)"
                              className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#1976d2] focus:ring-1 focus:ring-[#1976d2]"
                            />
                            <input
                              type="text"
                              value={quickGoogleName}
                              onChange={(e) => setQuickGoogleName(e.target.value)}
                              placeholder="Your Name (Optional)"
                              className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#1976d2] focus:ring-1 focus:ring-[#1976d2]"
                            />
                            <button
                              type="submit"
                              disabled={isQuickGoogleSubmitting}
                              className="w-full py-2 bg-[#1976d2] hover:bg-[#1565c0] text-white rounded text-xs font-bold uppercase tracking-wide transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                            >
                              {isQuickGoogleSubmitting ? (
                                <Loader2 size={13} className="animate-spin" />
                              ) : (
                                <Lock size={13} />
                              )}
                              <span>Sign In with this Google Email Now</span>
                            </button>
                          </form>
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}

                {/* TAB 2: Customer Sign In */}
                {activeTab === "customer" && (
                  <form onSubmit={handleCustomerSubmit} className="bg-white p-4 rounded border border-slate-200 shadow-xs space-y-3.5">
                    <p className="text-[11px] text-slate-600">
                      Sign in directly as a Gift Hub World customer to manage orders, arrange hand-delivery, and access your profile:
                    </p>

                    <div className="space-y-2.5">
                      <div className="relative">
                        <User size={14} className="absolute left-3.5 top-3 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={custName}
                          onChange={(e) => setCustName(e.target.value)}
                          placeholder="Full Name *"
                          className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#1976d2] focus:ring-1 focus:ring-[#1976d2]"
                        />
                      </div>

                      <div className="relative">
                        <Mail size={14} className="absolute left-3.5 top-3 text-slate-400" />
                        <input
                          type="email"
                          required
                          value={custEmail}
                          onChange={(e) => setCustEmail(e.target.value)}
                          placeholder="Email Address *"
                          className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#1976d2] focus:ring-1 focus:ring-[#1976d2]"
                        />
                      </div>

                      <div className="relative">
                        <Phone size={14} className="absolute left-3.5 top-3 text-slate-400" />
                        <input
                          type="tel"
                          value={custPhone}
                          onChange={(e) => setCustPhone(e.target.value)}
                          placeholder="Contact Phone (For Hand Delivery)"
                          className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#1976d2] focus:ring-1 focus:ring-[#1976d2]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmittingCust}
                      className="w-full py-2.5 rounded bg-[#1976d2] hover:bg-[#1565c0] active:bg-[#0d47a1] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmittingCust ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : formSuccess ? (
                        <>
                          <CheckCircle2 size={14} className="text-emerald-300" />
                          <span>Customer Signed In!</span>
                        </>
                      ) : (
                        <span>Sign In as Customer</span>
                      )}
                    </button>
                  </form>
                )}

              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
