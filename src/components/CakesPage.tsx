/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from "react";
import { 
  Sparkles, 
  ShoppingBag, 
  Check, 
  Heart, 
  Clock, 
  ShieldCheck, 
  Award, 
  ArrowLeft,
  Search,
  X,
  CheckCircle2,
  ChevronDown,
  Cake
} from "lucide-react";
import { useCart } from "../lib/CartContext";
import { useWishlist } from "../lib/WishlistContext";

export interface IndianBakeryCake {
  number: number;
  id: string;
  name: string;
  category: "Indian Mithai Fusion" | "Chocolates & Truffles" | "Classic Bakery Bestsellers" | "Fruit & Floral" | "Gourmet Specials" | "100% Eggless Specials";
  priceHalfKg: number;
  priceOneKg: number;
  image: string;
  description: string;
  tag: string;
  flavors: string[];
  egglessAvailable: boolean;
  bestseller?: boolean;
}

export const INDIAN_BAKERY_FLAVOURS: IndianBakeryCake[] = [
  {
    number: 1,
    id: "cake-black-forest",
    name: "Black Forest Cake",
    category: "Classic Bakery Bestsellers",
    priceHalfKg: 549,
    priceOneKg: 999,
    image: "./assets/images/cake_black_forest_1792325134041.jpg",
    description: "Classic Indian bakery favorite: layers of rich chocolate sponge soaked in cherry syrup, loaded with whipped cream, dark chocolate shavings, and glossy maraschino cherries.",
    tag: "All-Time Favorite",
    flavors: ["Dark Chocolate Shavings", "Whipped Sweet Cream", "Maraschino Cherries"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 2,
    id: "cake-white-forest",
    name: "White Forest Cake",
    category: "Classic Bakery Bestsellers",
    priceHalfKg: 549,
    priceOneKg: 999,
    image: "./assets/images/cake_berry_floral_1792324210197.jpg",
    description: "Delicate vanilla chiffon sponge layered with vanilla whipped cream, imported white chocolate curls, and red cherry compote.",
    tag: "Classic Delight",
    flavors: ["White Chocolate Curls", "Vanilla Whip", "Red Cherries"],
    egglessAvailable: true
  },
  {
    number: 3,
    id: "cake-chocolate-truffle",
    name: "Chocolate Truffle Cake",
    category: "Chocolates & Truffles",
    priceHalfKg: 699,
    priceOneKg: 1299,
    image: "./assets/images/cake_chocolate_truffle_1792324189953.jpg",
    description: "Silky pure Dutch cocoa sponge smothered in rich Belgian chocolate ganache, adorned with edible garden rose petals and 24K edible gold flakes.",
    tag: "Boutique Bestseller",
    flavors: ["Belgian Couverture Ganache", "Dutch Cocoa", "24K Gold Flakes"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 4,
    id: "cake-chocolate-fudge",
    name: "Chocolate Fudge Cake",
    category: "Chocolates & Truffles",
    priceHalfKg: 649,
    priceOneKg: 1199,
    image: "./assets/images/cake_chocolate_truffle_1792324189953.jpg",
    description: "Dense, gooey chocolate fudge cake with molten chocolate layers, crispy chocolate pearls, and warm caramelized cocoa glaze.",
    tag: "Ultra Rich",
    flavors: ["Molten Fudge Ganache", "Cocoa Sponge", "Crispy Chocolate Pearls"],
    egglessAvailable: true
  },
  {
    number: 5,
    id: "cake-pineapple-cream",
    name: "Pineapple Cream Cake",
    category: "Classic Bakery Bestsellers",
    priceHalfKg: 499,
    priceOneKg: 899,
    image: "./assets/images/cake_butterscotch_1792325150158.jpg",
    description: "The timeless Indian celebration cake: ultra-moist sponge soaked in pineapple nectar, filled with juicy caramelized pineapple tidbits and fresh whipped cream.",
    tag: "Retro Bestseller",
    flavors: ["Sweet Pineapple Tidbits", "Airy Vanilla Cream", "Caramelized Glaze"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 6,
    id: "cake-butterscotch",
    name: "Butterscotch Cake",
    category: "Classic Bakery Bestsellers",
    priceHalfKg: 549,
    priceOneKg: 999,
    image: "./assets/images/cake_butterscotch_1792325150158.jpg",
    description: "Golden vanilla sponge layered with caramelized butterscotch cream, topped with generous homemade cashew praline crunch and golden caramel drizzle.",
    tag: "Crowd Favorite",
    flavors: ["Crunchy Cashew Praline", "Brown Butter Toffee", "Caramel Drizzle"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 7,
    id: "cake-red-velvet",
    name: "Red Velvet Cake",
    category: "Gourmet Specials",
    priceHalfKg: 699,
    priceOneKg: 1299,
    image: "./assets/images/cake_red_velvet_delight_1792324542193.jpg",
    description: "Striking crimson cocoa sponge with silky whipped cream cheese frosting rosettes, edible red damask rose petals, and golden shimmer dust.",
    tag: "Romantic Classic",
    flavors: ["Cocoa Red Crumb", "Whipped Cream Cheese", "Rose Petals"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 8,
    id: "cake-vanilla",
    name: "Vanilla Cake",
    category: "Classic Bakery Bestsellers",
    priceHalfKg: 449,
    priceOneKg: 799,
    image: "./assets/images/cake_berry_floral_1792324210197.jpg",
    description: "Light-as-air vanilla bean sponge layered with fragrant French cream and colorful celebration sprinkles. Perfect for classic gatherings.",
    tag: "Timeless Simple",
    flavors: ["Pure Vanilla Bean", "Whipped Cream", "Featherlight Sponge"],
    egglessAvailable: true
  },
  {
    number: 9,
    id: "cake-strawberry",
    name: "Strawberry Cake",
    category: "Fruit & Floral",
    priceHalfKg: 599,
    priceOneKg: 1099,
    image: "./assets/images/cake_berry_floral_1792324210197.jpg",
    description: "Pink vanilla sponge layered with Mahabaleshwar strawberry crush, fresh strawberry compote, and delicate white chocolate shavings.",
    tag: "Berry Fresh",
    flavors: ["Mahabaleshwar Strawberry", "Vanilla Creme", "White Chocolate"],
    egglessAvailable: true
  },
  {
    number: 10,
    id: "cake-mango",
    name: "Mango Cake",
    category: "Fruit & Floral",
    priceHalfKg: 649,
    priceOneKg: 1199,
    image: "./assets/images/cake_mango_floral_1792324559661.jpg",
    description: "A seasonal Indian delight: moist sponge soaked in Alphonso mango pulp, layered with fresh mango chunks and glistening golden mango glaze.",
    tag: "King of Fruits",
    flavors: ["Alphonso Mango Puree", "Juicy Mango Chunks", "Golden Glaze"],
    egglessAvailable: true
  },
  {
    number: 11,
    id: "cake-rasmalai",
    name: "Rasmalai Cake",
    category: "Indian Mithai Fusion",
    priceHalfKg: 799,
    priceOneKg: 1499,
    image: "./assets/images/cake_rasmalai_kesar_1792325117942.jpg",
    description: "The crown jewel of Indian fusion baking: cardamom-infused vanilla sponge soaked in saffron rabri milk, topped with mini juicy rasmalai chenna discs, slivered pistachios, and silver vark.",
    tag: "Indian Royal Specialty",
    flavors: ["Saffron Rabri Milk", "Mini Chenna Rasmalai", "Pistachio & Silver Vark"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 12,
    id: "cake-gulab-jamun",
    name: "Gulab Jamun Cake",
    category: "Indian Mithai Fusion",
    priceHalfKg: 749,
    priceOneKg: 1399,
    image: "./assets/images/cake_rasmalai_kesar_1792325117942.jpg",
    description: "Warm cardamom sponge layered with rose-scented cream, studded with melt-in-mouth syrup-soaked mini gulab jamuns, roasted almonds, and saffron strands.",
    tag: "Mithai Fusion",
    flavors: ["Mini Gulab Jamuns", "Rose Cardamom Syrup", "Toasted Almonds"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 13,
    id: "cake-kaju-katli",
    name: "Kaju Katli Cake",
    category: "Indian Mithai Fusion",
    priceHalfKg: 849,
    priceOneKg: 1599,
    image: "./assets/images/cake_rasmalai_kesar_1792325117942.jpg",
    description: "Rich royal cashew sponge infused with pure cashew paste and cardamom, decorated with authentic diamond-cut silver vark Kaju Katli pieces.",
    tag: "Festive Luxury",
    flavors: ["Pure Cashew Cream", "Diamond Kaju Katli", "Edible Silver Foil"],
    egglessAvailable: true
  },
  {
    number: 14,
    id: "cake-motichoor-laddu",
    name: "Motichoor Laddu Cake",
    category: "Indian Mithai Fusion",
    priceHalfKg: 749,
    priceOneKg: 1399,
    image: "./assets/images/cake_rasmalai_kesar_1792325117942.jpg",
    description: "Festive celebration cake made with pure desi ghee motichoor pearl boondi, layered with saffron cardamom cream, roasted pistachios, and gold foil.",
    tag: "Festive Sensation",
    flavors: ["Pure Ghee Motichoor", "Kesar Cardamom Creme", "Roasted Pistachios"],
    egglessAvailable: true
  },
  {
    number: 15,
    id: "cake-kulfi",
    name: "Kulfi Cake",
    category: "Indian Mithai Fusion",
    priceHalfKg: 799,
    priceOneKg: 1449,
    image: "./assets/images/cake_rasmalai_kesar_1792325117942.jpg",
    description: "Inspired by traditional matka kulfi: dense mawa sponge infused with condensed milk, crushed green cardamom, saffron, and roasted mixed nuts.",
    tag: "Desi Chill",
    flavors: ["Mawa & Rabri Cream", "Green Cardamom", "Nutty Pista Badam"],
    egglessAvailable: true
  },
  {
    number: 16,
    id: "cake-kesar-pista",
    name: "Kesar Pista Cake",
    category: "Indian Mithai Fusion",
    priceHalfKg: 749,
    priceOneKg: 1399,
    image: "./assets/images/cake_rasmalai_kesar_1792325117942.jpg",
    description: "Aromatic Kashmiri saffron infused sponge generously speckled with crunchy California pistachios and wrapped in saffron-tinted velvet buttercream.",
    tag: "Kashmiri Gold",
    flavors: ["Kashmiri Kesar", "Crunchy Pistachio", "Saffron Velour"],
    egglessAvailable: true
  },
  {
    number: 17,
    id: "cake-rabri",
    name: "Rabri Cake",
    category: "Indian Mithai Fusion",
    priceHalfKg: 799,
    priceOneKg: 1499,
    image: "./assets/images/cake_rasmalai_kesar_1792325117942.jpg",
    description: "Multi-layered milk cake soaked in slow-simmered rich rabri malai with visible cream flakes, fragrant cardamom, and edible gold leaf.",
    tag: "Decadent Mithai",
    flavors: ["Slow Simmered Rabri", "Cream Malai Flakes", "Cardamom Aroma"],
    egglessAvailable: true
  },
  {
    number: 18,
    id: "cake-oreo",
    name: "Oreo Cake",
    category: "Chocolates & Truffles",
    priceHalfKg: 599,
    priceOneKg: 1099,
    image: "./assets/images/cake_chocolate_truffle_1792324189953.jpg",
    description: "Crushed Oreo cookie buttercream sandwiched between moist dark chocolate sponge layers, frosted with cookie crumbs and whole mini Oreos.",
    tag: "Cookies & Cream",
    flavors: ["Oreo Cookie Buttercream", "Cocoa Sponge", "Crispy Cookie Crumb"],
    egglessAvailable: true
  },
  {
    number: 19,
    id: "cake-kitkat",
    name: "KitKat Cake",
    category: "Chocolates & Truffles",
    priceHalfKg: 699,
    priceOneKg: 1299,
    image: "./assets/images/cake_chocolate_truffle_1792324189953.jpg",
    description: "Surrounded by crispy chocolate KitKat fingers with rich chocolate ganache center, finished with M&M gems and celebratory chocolate curls.",
    tag: "Chocolate Overload",
    flavors: ["KitKat Wafer Fingers", "Chocolate Ganache", "Colorful Gems"],
    egglessAvailable: true
  },
  {
    number: 20,
    id: "cake-ferrero-rocher",
    name: "Ferrero Rocher Cake",
    category: "Chocolates & Truffles",
    priceHalfKg: 899,
    priceOneKg: 1699,
    image: "./assets/images/cake_chocolate_truffle_1792324189953.jpg",
    description: "Ultra-luxury roasted hazelnut praline cake infused with Nutella spread, topped with golden-wrapped Ferrero Rocher pralines and dark chocolate drip.",
    tag: "Luxury Truffle",
    flavors: ["Roasted Hazelnuts", "Ferrero Rocher Truffles", "Nutella Swirl"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 21,
    id: "cake-coffee",
    name: "Coffee Cake",
    category: "Gourmet Specials",
    priceHalfKg: 599,
    priceOneKg: 1099,
    image: "./assets/images/cake_chocolate_truffle_1792324189953.jpg",
    description: "Rich espresso-infused sponge with velvety mocha buttercream and roasted coffee beans. Perfect accompaniment for evening tea or sophisticated parties.",
    tag: "Mocha Aroma",
    flavors: ["Dark Roasted Espresso", "Mocha Buttercream", "Cocoa Dust"],
    egglessAvailable: true
  },
  {
    number: 22,
    id: "cake-fruit",
    name: "Fruit Cake",
    category: "Fruit & Floral",
    priceHalfKg: 549,
    priceOneKg: 999,
    image: "./assets/images/cake_mango_floral_1792324559661.jpg",
    description: "Traditional moist fruit loaf cake studded with golden sultanas, candied cherries, orange peel, and warm spices. Deliciously fragrant and dense.",
    tag: "Traditional Baker",
    flavors: ["Candied Cherries", "Orange Peel & Raisins", "Aromatic Spices"],
    egglessAvailable: true
  },
  {
    number: 23,
    id: "cake-plum",
    name: "Plum Cake",
    category: "Classic Bakery Bestsellers",
    priceHalfKg: 599,
    priceOneKg: 1099,
    image: "./assets/images/cake_black_forest_1792325134041.jpg",
    description: "Authentic Anglo-Indian festive plum cake baked with dry fruits soaked for weeks in non-alcoholic fruit juices, cinnamon, nutmeg, and black treacle.",
    tag: "Heritage Recipe",
    flavors: ["Soaked Black Plums", "Cinnamon & Nutmeg", "Caramel Treacle"],
    egglessAvailable: true
  },
  {
    number: 24,
    id: "cake-honey",
    name: "Honey Cake",
    category: "Classic Bakery Bestsellers",
    priceHalfKg: 499,
    priceOneKg: 899,
    image: "./assets/images/cake_butterscotch_1792325150158.jpg",
    description: "Iconic South Indian Iyengar-style bakery honey cake: fluffy sponge soaked in aromatic honey syrup, topped with mixed fruit jam and desiccated coconut.",
    tag: "Bakery Nostalgia",
    flavors: ["Pure Honey Syrup", "Mixed Fruit Jam", "Toasted Coconut"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 25,
    id: "cake-marble",
    name: "Marble Cake",
    category: "Classic Bakery Bestsellers",
    priceHalfKg: 499,
    priceOneKg: 899,
    image: "./assets/images/cake_chocolate_truffle_1792324189953.jpg",
    description: "A whimsical swirl of rich chocolate and fragrant vanilla batter, creating an artistic marbled pattern in every slice with milk chocolate glaze.",
    tag: "Dual Flavor",
    flavors: ["Swirled Cocoa & Vanilla", "Milk Chocolate Glaze", "Buttery Crumb"],
    egglessAvailable: true
  },
  {
    number: 26,
    id: "cake-eggless-chocolate",
    name: "Eggless Chocolate Cake",
    category: "100% Eggless Specials",
    priceHalfKg: 599,
    priceOneKg: 1099,
    image: "./assets/images/cake_chocolate_truffle_1792324189953.jpg",
    description: "100% vegetarian moist chocolate cake with zero egg compromise: silky chocolate sponge with fresh cocoa buttercream and dark chocolate curls.",
    tag: "100% Pure Veg",
    flavors: ["Pure Veg Cocoa Sponge", "Dark Chocolate Curls", "Silky Ganache"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 27,
    id: "cake-eggless-vanilla",
    name: "Eggless Vanilla Cake",
    category: "100% Eggless Specials",
    priceHalfKg: 499,
    priceOneKg: 899,
    image: "./assets/images/cake_berry_floral_1792324210197.jpg",
    description: "100% pure vegetarian vanilla sponge prepared with condensed milk and butter, frosted with fresh dairy cream and edible floral sprinkles.",
    tag: "100% Pure Veg",
    flavors: ["Pure Veg Vanilla", "Fresh Dairy Cream", "Floral Sprinkles"],
    egglessAvailable: true
  },
  {
    number: 28,
    id: "cake-fresh-fruit",
    name: "Fresh Fruit Cake",
    category: "Fruit & Floral",
    priceHalfKg: 699,
    priceOneKg: 1299,
    image: "./assets/images/cake_mango_floral_1792324559661.jpg",
    description: "Light vanilla sponge overflowing with seasonal orchard fruits: kiwi slices, pomegranate pearls, black grapes, dragonfruit, pineapple tidbits, and apricot glaze.",
    tag: "Garden Fresh",
    flavors: ["Fresh Exotic Fruits", "Apricot Fruit Glaze", "Light Vanilla Whip"],
    egglessAvailable: true,
    bestseller: true
  },
  {
    number: 29,
    id: "cake-blueberry",
    name: "Blueberry Cake",
    category: "Fruit & Floral",
    priceHalfKg: 699,
    priceOneKg: 1299,
    image: "./assets/images/cake_berry_floral_1792324210197.jpg",
    description: "Moist vanilla-blueberry sponge filled with imported tart wild blueberry compote and light purple whipped blueberry mascarpone cream.",
    tag: "Berry Bliss",
    flavors: ["Wild Blueberry Compote", "Berry Mascarpone", "White Chocolate Pearls"],
    egglessAvailable: true
  },
  {
    number: 30,
    id: "cake-lotus-biscoff",
    name: "Lotus Biscoff Cake",
    category: "Gourmet Specials",
    priceHalfKg: 849,
    priceOneKg: 1599,
    image: "./assets/images/cake_butterscotch_1792325150158.jpg",
    description: "Trendsetting patisserie creation: spiced Belgian Lotus Biscoff speculoos spread layered with caramelized cinnamon cookie crumb and crunchy Biscoff biscuits.",
    tag: "Modern Gourmet",
    flavors: ["Caramelized Biscoff Spread", "Speculoos Cookie Crumbs", "Cinnamon Cream"],
    egglessAvailable: true,
    bestseller: true
  }
];

interface CakesPageProps {
  onBackToHome: () => void;
  externalSearchQuery?: string;
}

export function CakesPage({ onBackToHome, externalSearchQuery = "" }: CakesPageProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [activeCategory, setActiveCategory] = useState<string>("All (30 Flavours)");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);

  // Selected Size per card toggle (half kg vs 1kg)
  const [selectedSizes, setSelectedSizes] = useState<Record<string, "half" | "one">>({});

  // Customizer State
  const [customFlavor, setCustomFlavor] = useState<string>(INDIAN_BAKERY_FLAVOURS[10].name); // Rasmalai Cake default
  const [weightOption, setWeightOption] = useState<{ label: string; multiplier: number; size: string }>({ 
    label: "1.0 kg (Serves 8–10)", 
    multiplier: 1.0, 
    size: "1.0 kg" 
  });
  const [isEggless, setIsEggless] = useState<boolean>(true);
  const [cakeMessage, setCakeMessage] = useState<string>("Happy Birthday!");
  const [customAdded, setCustomAdded] = useState(false);

  const categories = [
    "All (30 Flavours)",
    "Indian Mithai Fusion",
    "Classic Bakery Bestsellers",
    "Chocolates & Truffles",
    "Fruit & Floral",
    "Gourmet Specials",
    "100% Eggless Specials"
  ];

  const effectiveSearch = (searchQuery.trim() || externalSearchQuery.trim()).toLowerCase();

  const filteredCakes = useMemo(() => {
    return INDIAN_BAKERY_FLAVOURS.filter((cake) => {
      const matchesCategory = 
        activeCategory === "All (30 Flavours)" || 
        activeCategory === "All" ||
        cake.category === activeCategory;

      const matchesSearch = 
        !effectiveSearch || 
        cake.name.toLowerCase().includes(effectiveSearch) ||
        cake.description.toLowerCase().includes(effectiveSearch) ||
        cake.flavors.some(f => f.toLowerCase().includes(effectiveSearch));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, effectiveSearch]);

  const getCakePrice = (cake: IndianBakeryCake, size: "half" | "one") => {
    return size === "half" ? cake.priceHalfKg : cake.priceOneKg;
  };

  const handleAddCatalogCake = async (cake: IndianBakeryCake) => {
    const size = selectedSizes[cake.id] || "one";
    const price = getCakePrice(cake, size);
    const weightLabel = size === "half" ? "0.5 kg" : "1.0 kg";

    await addToCart({
      productId: `${cake.id}-${size}`,
      name: `${cake.name} (${weightLabel})`,
      price: price,
      quantity: 1,
      image: cake.image,
      type: "curated",
    });

    setQuickAddedId(`${cake.id}-${size}`);
    setTimeout(() => setQuickAddedId(null), 1800);
  };

  const handleAddCustomCake = async () => {
    const selectedCakeObj = INDIAN_BAKERY_FLAVOURS.find(c => c.name === customFlavor) || INDIAN_BAKERY_FLAVOURS[0];
    const basePrice = weightOption.size === "0.5 kg" ? selectedCakeObj.priceHalfKg : selectedCakeObj.priceOneKg;
    const finalPrice = weightOption.size === "1.5 kg" ? Math.round(selectedCakeObj.priceOneKg * 1.45) : basePrice;

    await addToCart({
      productId: `custom-cake-${Date.now()}`,
      name: `Bespoke ${customFlavor} Cake (${weightOption.size}${isEggless ? ", 100% Eggless" : ""})`,
      price: finalPrice,
      quantity: 1,
      image: selectedCakeObj.image,
      type: "bespoke",
    });

    setCustomAdded(true);
    setTimeout(() => setCustomAdded(false), 2000);
  };

  return (
    <div className="space-y-6 font-sans text-slate-800">
      
      {/* Top Breadcrumb & Return Nav */}
      <div className="bg-slate-100 p-2.5 rounded border border-slate-300 flex items-center justify-between flex-wrap gap-2 text-xs">
        <button
          onClick={onBackToHome}
          className="glossy-btn-grey px-3 py-1.5 rounded flex items-center gap-1.5"
        >
          <ArrowLeft size={13} />
          <span>Return to 💐 Bouquet Boutique</span>
        </button>

        <div className="flex items-center gap-1.5 text-blue-900 font-semibold font-mono text-[11px]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>30 Authentic Indian Bakery Cake Flavours Available</span>
        </div>
      </div>

      {/* Hero Banner Box Panel */}
      <section className="box-panel">
        <div className="box-header-gradient flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Cake size={15} className="text-amber-300" />
            <span className="uppercase tracking-wider">Gourmet Patisserie & Indian Fusion Cakes</span>
          </div>
          <span className="text-[11px] text-sky-200">
            Same-Day Fresh Baking
          </span>
        </div>

        <div className="p-5 sm:p-6 bg-gradient-to-b from-white to-blue-50/20">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <span className="px-2.5 py-0.5 rounded bg-blue-100 text-blue-900 font-bold text-[10px] uppercase tracking-wider font-mono">
                30 Signature Indian Bakery Cake Flavours
              </span>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-900 leading-tight">
                Authentic Indian Bakery & Fusion Cakes
              </h1>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                From traditional mithai fusion cakes (Rasmalai, Gulab Jamun, Kaju Katli) and retro bakery classics (Black Forest, Butterscotch, Pineapple) to premium Lotus Biscoff and Ferrero Rocher. Freshly baked same-day in 100% Pure Veg (Eggless) or Gourmet options.
              </p>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Clock size={14} className="text-blue-600 shrink-0" />
                  <span className="text-[11px]">Baked Same Day</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                  <span className="text-[11px]">100% Eggless Option</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award size={14} className="text-amber-500 shrink-0" />
                  <span className="text-[11px]">Free Candles & Card</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded border border-slate-300 overflow-hidden shadow-xs relative">
                <img
                  src="./assets/images/cake_rasmalai_kesar_1792325117942.jpg"
                  alt="Authentic Indian Rasmalai Fusion Cake"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-slate-900/80 p-2 rounded text-white text-xs">
                  <strong className="block text-amber-300 text-[10px] uppercase font-mono">№ 11 Rasmalai Kesar Cake</strong>
                  <span className="text-[11px] text-slate-300">Saffron cream, soft rasgulla milk sponge & pistachios</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Custom Cake Designer with ALL 30 Flavours */}
      <section className="box-panel">
        <div className="box-header-gradient flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Sparkles size={15} className="text-amber-300" />
            <span className="uppercase tracking-wider">Custom Celebration Cake Order Form</span>
          </div>
          <span className="text-[11px] text-sky-200">
            Select Any Weight & Eggless Option
          </span>
        </div>
        <div className="p-4 sm:p-6 bg-white">
          <div className="max-w-3xl mb-6 pb-3 border-b border-slate-200">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight">
              Design Your Cake from 30 Indian Bakery Flavours
            </h2>
            <p className="text-slate-500 text-xs mt-1">
              Select any of our 30 bakery flavours, customize weight (0.5kg to 1.5kg), choose dietary preferences, and write your personal chocolate piping message.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Customizer Controls */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Flavor Dropdown / Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>1. Choose Flavour (30 Available)</span>
                  <span className="text-blue-700 font-mono text-[11px] font-semibold">
                    {INDIAN_BAKERY_FLAVOURS.find(c => c.name === customFlavor)?.tag}
                  </span>
                </label>
                
                <div className="relative">
                  <select
                    value={customFlavor}
                    onChange={(e) => setCustomFlavor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:border-blue-600 shadow-xs appearance-none pr-10 cursor-pointer"
                  >
                    <optgroup label="⭐ Indian Mithai Fusion Flavours">
                      {INDIAN_BAKERY_FLAVOURS.filter(c => c.category === "Indian Mithai Fusion").map(c => (
                        <option key={c.id} value={c.name}>{c.number}. {c.name} — from ₹{c.priceHalfKg}</option>
                      ))}
                    </optgroup>
                    <optgroup label="🍫 Chocolates & Truffles">
                      {INDIAN_BAKERY_FLAVOURS.filter(c => c.category === "Chocolates & Truffles").map(c => (
                        <option key={c.id} value={c.name}>{c.number}. {c.name} — from ₹{c.priceHalfKg}</option>
                      ))}
                    </optgroup>
                    <optgroup label="🎂 Classic Bakery Bestsellers">
                      {INDIAN_BAKERY_FLAVOURS.filter(c => c.category === "Classic Bakery Bestsellers").map(c => (
                        <option key={c.id} value={c.name}>{c.number}. {c.name} — from ₹{c.priceHalfKg}</option>
                      ))}
                    </optgroup>
                    <optgroup label="🍓 Fruit & Floral">
                      {INDIAN_BAKERY_FLAVOURS.filter(c => c.category === "Fruit & Floral").map(c => (
                        <option key={c.id} value={c.name}>{c.number}. {c.name} — from ₹{c.priceHalfKg}</option>
                      ))}
                    </optgroup>
                    <optgroup label="✨ Gourmet Specials & 100% Eggless">
                      {INDIAN_BAKERY_FLAVOURS.filter(c => c.category === "Gourmet Specials" || c.category === "100% Eggless Specials").map(c => (
                        <option key={c.id} value={c.name}>{c.number}. {c.name} — from ₹{c.priceHalfKg}</option>
                      ))}
                    </optgroup>
                  </select>
                  <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Quick Popular Flavour Chips */}
              <div>
                <span className="text-[11px] text-slate-500 font-semibold block mb-2">Popular Quick Picks:</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Rasmalai Cake", 
                    "Black Forest Cake", 
                    "Butterscotch Cake", 
                    "Chocolate Truffle Cake", 
                    "Red Velvet Cake", 
                    "Gulab Jamun Cake",
                    "Lotus Biscoff Cake"
                  ].map((pop) => (
                    <button
                      key={pop}
                      type="button"
                      onClick={() => setCustomFlavor(pop)}
                      className={`px-2.5 py-1 text-xs rounded font-medium transition-all ${
                        customFlavor === pop
                          ? "bg-blue-700 text-white font-bold shadow-xs"
                          : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      {pop}
                    </button>
                  ))}
                </div>
              </div>

              {/* Weight & Size Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  2. Select Weight & Servings
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: "0.5 kg (Serves 4–6)", size: "0.5 kg", multiplier: 0.5 },
                    { label: "1.0 kg (Serves 8–10)", size: "1.0 kg", multiplier: 1.0 },
                    { label: "1.5 kg (Serves 12–15)", size: "1.5 kg", multiplier: 1.45 },
                  ].map((sz) => {
                    const activeCake = INDIAN_BAKERY_FLAVOURS.find(c => c.name === customFlavor) || INDIAN_BAKERY_FLAVOURS[0];
                    const price = sz.size === "0.5 kg" ? activeCake.priceHalfKg : sz.size === "1.0 kg" ? activeCake.priceOneKg : Math.round(activeCake.priceOneKg * 1.45);

                    return (
                      <button
                        key={sz.label}
                        type="button"
                        onClick={() => setWeightOption(sz)}
                        className={`p-3 rounded border text-left transition-all ${
                          weightOption.size === sz.size
                            ? "border-blue-600 bg-blue-50/70 ring-1 ring-blue-500 shadow-xs"
                            : "border-slate-300 hover:border-blue-400 bg-white"
                        }`}
                      >
                        <span className="block font-bold text-xs text-slate-900">{sz.size}</span>
                        <span className="text-[10px] text-slate-500 block">{sz.label.split("(")[1].replace(")", "")}</span>
                        <span className="text-xs font-mono font-bold text-blue-800 mt-1 block">₹{price.toLocaleString()}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dietary Option */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  3. Dietary Preference
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEggless(true)}
                    className={`flex-1 px-4 py-2 rounded text-xs font-semibold border transition-all flex items-center justify-center gap-2 ${
                      isEggless
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800 shadow-xs"
                        : "border-slate-300 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" />
                    <span>100% Pure Veg (Eggless)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEggless(false)}
                    className={`flex-1 px-4 py-2 rounded text-xs font-semibold border transition-all flex items-center justify-center gap-2 ${
                      !isEggless
                        ? "border-blue-600 bg-blue-50 text-blue-900 shadow-xs"
                        : "border-slate-300 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span>Regular Bakery Recipe</span>
                  </button>
                </div>
              </div>

              {/* Custom Piping Message */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  4. Custom Piping Message on Cake (Complimentary)
                </label>
                <input
                  type="text"
                  maxLength={35}
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  placeholder="e.g., Happy Birthday Priya ❤️"
                  className="w-full px-3.5 py-2 rounded border border-slate-300 text-xs focus:outline-none focus:border-blue-600 bg-white"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">Handwritten with chocolate ganache plaque + complimentary candles & knife</span>
              </div>

            </div>

            {/* Live Customizer Preview Card */}
            {(() => {
              const activeCake = INDIAN_BAKERY_FLAVOURS.find(c => c.name === customFlavor) || INDIAN_BAKERY_FLAVOURS[0];
              const calculatedPrice = weightOption.size === "0.5 kg" ? activeCake.priceHalfKg : weightOption.size === "1.0 kg" ? activeCake.priceOneKg : Math.round(activeCake.priceOneKg * 1.45);

              return (
                <div className="lg:col-span-5 bg-slate-50 p-5 rounded border border-slate-300 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="relative aspect-[16/10] rounded overflow-hidden mb-3.5 border border-slate-300 bg-slate-100">
                      <img
                        src={activeCake.image}
                        alt={activeCake.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-900/85 text-[10px] text-white font-mono font-bold">
                        № {activeCake.number.toString().padStart(2, "0")} of 30
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-500 mb-1">
                      <span>{activeCake.category}</span>
                      <span className="text-emerald-700 font-mono">● Fresh</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {activeCake.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      {weightOption.size} • {isEggless ? "100% Pure Veg (Eggless)" : "Regular Recipe"}
                    </p>

                    {/* Message preview plaque */}
                    {cakeMessage && (
                      <div className="mt-3.5 p-2.5 rounded bg-amber-50 border border-amber-200 text-center">
                        <span className="text-[9px] uppercase font-bold text-amber-800 tracking-wider block font-mono">
                          Chocolate Plaque Inscription:
                        </span>
                        <span className="text-xs font-serif italic text-amber-950 font-semibold block mt-0.5">
                          "{cakeMessage}"
                        </span>
                      </div>
                    )}

                    <div className="mt-5 pt-3.5 border-t border-slate-200 flex items-baseline justify-between">
                      <span className="text-xs text-slate-500 font-medium uppercase">Bespoke Price</span>
                      <span className="text-xl font-bold font-mono text-slate-900">
                        ₹{calculatedPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleAddCustomCake}
                    disabled={customAdded}
                    className={`w-full py-2.5 px-4 rounded text-xs flex items-center justify-center gap-2 ${
                      customAdded
                        ? "bg-emerald-600 text-white font-bold"
                        : "glossy-btn-blue"
                    }`}
                  >
                    {customAdded ? (
                      <>
                        <Check size={15} />
                        <span>Custom Cake Added to Bag!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={15} />
                        <span>Add Bespoke {customFlavor.split(" ")[0]} to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })()}

          </div>
        </div>
      </section>

      {/* Complete 30-Flavour Indian Bakery Catalog Grid — Styled identically to Bouquet Catalog */}
      <section className="box-panel mb-6 font-sans">
        {/* Box Header: Gradient Title Bar */}
        <div className="box-header-gradient flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <Cake size={15} className="text-sky-300" />
            <span className="uppercase tracking-wider">
              Curated Indian Bakery Cake Catalog (30 Flavours)
            </span>
          </div>

          <div className="relative w-full sm:w-56">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 30 cake flavours..."
              className="w-full pl-8 pr-7 py-1 text-xs rounded bg-blue-950 text-white placeholder-slate-400 border border-blue-800 focus:outline-none focus:border-sky-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Sub-toolbar: Category Tabs */}
        <div className="bg-slate-100 border-b border-slate-300 p-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 py-1 text-xs rounded font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-blue-700 text-white font-bold shadow-xs"
                    : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="text-[11px] font-mono text-slate-600 ml-auto">
            Showing <strong>{filteredCakes.length}</strong> items
          </span>
        </div>

        {/* Box Body: Cake Cards Grid */}
        <div className="p-4 sm:p-5 bg-white">
          {filteredCakes.length === 0 ? (
            <div className="py-16 text-center space-y-2 bg-slate-50 border border-slate-200 rounded p-6">
              <p className="text-slate-500 font-semibold text-sm">No cake flavours match your filter</p>
              <p className="text-slate-400 text-xs">Try searching for Rasmalai, Black Forest, Butterscotch, or resetting filters.</p>
              <button
                type="button"
                onClick={() => { setSearchQuery(""); setActiveCategory("All (30 Flavours)"); }}
                className="mt-3 px-4 py-1.5 rounded glossy-btn-blue text-xs"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCakes.map((cake) => {
                const isFav = isInWishlist(cake.id);
                const currentSize = selectedSizes[cake.id] || "one";
                const currentPrice = getCakePrice(cake, currentSize);
                const isAdded = quickAddedId === `${cake.id}-${currentSize}`;
                const displayNum = cake.number.toString().padStart(2, "0");

                return (
                  <div
                    key={cake.id}
                    className="bg-white border border-slate-300 rounded p-3 flex flex-col justify-between hover:border-blue-500 hover:shadow-md transition-all group"
                  >
                    <div>
                      {/* Image Container with Bouquet Catalog Framing */}
                      <div className="relative aspect-[4/3] rounded overflow-hidden bg-slate-100 border border-slate-200 mb-3">
                        <img
                          src={cake.image}
                          alt={cake.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />

                        {/* Number Tag */}
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-900/85 text-white text-[10px] font-mono font-bold">
                          № {displayNum}
                        </span>

                        {/* Wishlist Button */}
                        <button
                          type="button"
                          onClick={() => toggleWishlist({
                            id: cake.id,
                            name: cake.name,
                            price: cake.priceOneKg,
                            image: cake.image,
                            category: cake.category
                          })}
                          className="absolute top-2 right-2 w-7 h-7 rounded bg-white/95 border border-slate-300 flex items-center justify-center shadow-xs hover:scale-110 transition-transform"
                          title="Wishlist"
                          aria-label="Save to Wishlist"
                        >
                          <Heart
                            size={13}
                            className={isFav ? "fill-rose-500 text-rose-500" : "text-slate-400"}
                          />
                        </button>

                        {/* 100% Veg Badge */}
                        <div className="absolute bottom-2 left-2">
                          <span className="px-2 py-0.5 rounded bg-emerald-700/90 text-white text-[10px] font-bold flex items-center gap-1 shadow-xs">
                            <CheckCircle2 size={10} />
                            <span>100% Veg Option</span>
                          </span>
                        </div>
                      </div>

                      {/* Metadata */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-500">
                          <span className="truncate">{cake.category}</span>
                          <span className="text-emerald-700 font-mono">● Fresh</span>
                        </div>

                        <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-blue-800 transition-colors line-clamp-1">
                          {cake.name}
                        </h3>

                        <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                          {cake.description}
                        </p>

                        {/* Flavor Notes */}
                        <div className="flex flex-wrap gap-1 pt-1">
                          {cake.flavors.map((flv) => (
                            <span
                              key={flv}
                              className="text-[10px] bg-slate-100 border border-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-medium"
                            >
                              {flv}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Size Switcher, Price & Action Button */}
                    <div className="pt-3 mt-3 border-t border-slate-100 space-y-2.5">
                      <div className="grid grid-cols-2 gap-1 bg-slate-100 border border-slate-200 p-1 rounded text-[11px] font-medium">
                        <button
                          type="button"
                          onClick={() => setSelectedSizes(prev => ({ ...prev, [cake.id]: "half" }))}
                          className={`py-1 rounded transition-all ${
                            currentSize === "half"
                              ? "bg-blue-700 text-white font-bold shadow-xs"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          0.5 kg • ₹{cake.priceHalfKg}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedSizes(prev => ({ ...prev, [cake.id]: "one" }))}
                          className={`py-1 rounded transition-all ${
                            currentSize === "one"
                              ? "bg-blue-700 text-white font-bold shadow-xs"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          1.0 kg • ₹{cake.priceOneKg}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] uppercase font-semibold text-slate-400 block -mb-0.5">
                            Price ({currentSize === "half" ? "0.5 kg" : "1.0 kg"})
                          </span>
                          <strong className="text-base sm:text-lg font-bold text-slate-900 font-mono">
                            ₹{currentPrice.toLocaleString()}
                          </strong>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddCatalogCake(cake)}
                          disabled={isAdded}
                          className={`px-3 py-1.5 rounded text-xs flex items-center gap-1.5 ${
                            isAdded
                              ? "bg-emerald-600 text-white font-bold"
                              : "glossy-btn-blue"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check size={13} />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag size={13} />
                              <span>Add to Cart</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
