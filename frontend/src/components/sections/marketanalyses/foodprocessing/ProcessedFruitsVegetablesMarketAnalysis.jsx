import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Apple,
  TrendingUp,
  Globe2,
  BarChart3,
  Award,
  Layers,
  ArrowRight,
  Play,
  CheckCircle2,
  ShieldCheck,
  Package,
  Sparkles,
  MapPin,
  ChevronRight,
  Ship,
  Boxes,
  Factory,
  Beaker,
  Droplets,
  Building2,
  FileText,
  Search,
  Check,
  X,
  Coins,
  Sprout,
  Scale,
  Leaf,
  Wheat,
  ShoppingBag,
  Truck,
  Clock,
  UtensilsCrossed,
} from "lucide-react";

import industryFoodImg from "../../../../assets/factory-tours/industry-food-beverages.jpg";
import globalTradeMapImg from "../../../../assets/homebg/global-trade-map.png";
import agroMapImg from "../../../../assets/homebg/agro-map.png";

// Sector Data Object for Processed Fruits & Vegetables with support for other segments
const segmentData = {
  "processed-fruits-vegetables": {
    name: "PROCESSED FRUITS & VEGETABLES",
    tagline: "Indian Farm Produce. Globally Ready, Value-Added Foods.",
    description:
      "A fast-growing segment that processes and preserves fruits and vegetables into safe, high-quality, convenient and long-shelf-life products. Offering diverse formats, consistent quality and year-round availability for global markets.",
    badges: [
      { title: "Value Addition", icon: TrendingUp },
      { title: "Food Safety", icon: ShieldCheck },
      { title: "Long Shelf Life", icon: Clock },
      { title: "Diverse Product Range", icon: Layers },
      { title: "Global Market Ready", icon: Globe2 },
    ],
    industryAtAGlance: [
      { title: "Large & Diverse Product Portfolio", icon: Sparkles },
      { title: "Strong Global Demand", icon: TrendingUp },
      { title: "Value-Added Indian Produce", icon: Sprout },
      { title: "Year-Round Supply Capability", icon: Truck },
      { title: "Wide Export Market Opportunity", icon: Globe2 },
    ],
    overview:
      "Processed fruits and vegetables are value-added food products made through cleaning, sorting, cutting, processing, preservation and packaging. The sector converts India's rich and diverse horticulture produce into convenient, safe and longer-shelf-life products for global retail, foodservice and food manufacturing.",
    growthData: [
      { year: "2024", value: "US$ 421 Bn", height: "55%" },
      { year: "2025", value: "US$ 449 Bn", height: "62%" },
      { year: "2026", value: "US$ 479 Bn", height: "70%" },
      { year: "2027", value: "US$ 511 Bn", height: "78%" },
      { year: "2028", value: "US$ 548 Bn", height: "85%" },
      { year: "2029", value: "US$ 586 Bn", height: "92%" },
      { year: "2030", value: "US$ 630 Bn", height: "100%", highlight: true },
    ],
    cagr: "~ 6.8%",
    cagrPeriod: "(2024 – 2030)",
    keyTakeaways: [
      "Rising global demand for convenient and value-added foods",
      "Growing capacity and quality standards in India's processing sector",
      "Strong export potential across multiple product categories",
      "Year-round supply and longer shelf life",
      "Increasing use in retail, foodservice and food manufacturing",
    ],
    productPortfolio: [
      {
        name: "Fruit Pulps & Purees",
        spec: "(Mango, Guava, Banana, Papaya)",
        desc: "Aseptic packaging, frozen concentrates & organic certifications.",
      },
      {
        name: "Fruit Concentrates & Aseptic Ingredients",
        spec: "(Bulk Bags / Drums)",
        desc: "High Brix clarity juices and purees for industrial beverage blending.",
      },
      {
        name: "Canned Fruits",
        spec: "(Pineapple, Mango, Mixed Fruits)",
        desc: "In light/heavy syrup or natural juice, export quality canning.",
      },
      {
        name: "Frozen Fruits",
        spec: "(IQF / Whole / Diced)",
        desc: "Individual Quick Frozen berries, mango cubes, papaya and melons.",
      },
      {
        name: "Dehydrated & Freeze-Dried Fruits",
        spec: "(Slices, Cubes, Powder)",
        desc: "Crispy snack formats, bakery toppings, muesli inclusions & powders.",
      },
      {
        name: "Fruit Powders",
        spec: "(Mango, Banana, Berry, etc.)",
        desc: "Spray-dried fruit powders for confectionery, nutraceuticals & beverages.",
      },
      {
        name: "Jams, Preserves & Fruit Fillings",
        spec: "(Spreads & Bakery Prep)",
        desc: "High fruit content preserves, pie fillings & fruit butter preparations.",
      },
      {
        name: "Tomato Paste, Puree & Ketchup",
        spec: "(Foodservice & Retail)",
        desc: "Cold break/hot break tomato paste in 28-30% and 36-38% Brix.",
      },
      {
        name: "Canned Vegetables",
        spec: "(Peas, Corn, Carrot, etc.)",
        desc: "Preserved baby corn, sweet corn, green peas, mushrooms & mixed beans.",
      },
      {
        name: "Frozen Vegetables",
        spec: "(IQF – Peas, Corn, Okra, Mixed Veg.)",
        desc: "Blast frozen sorted vegetables ready for culinary and institutional use.",
      },
      {
        name: "Dehydrated Vegetables",
        spec: "(Onion, Garlic, Tomato, Capsicum)",
        desc: "Flakes, minced, granules and powders for seasonings & instant foods.",
      },
      {
        name: "Pickles, Chutneys & Relishes",
        spec: "(Fruit & Vegetable Based)",
        desc: "Authentic mango, lime, mixed pickle & mango chutney in glass jars.",
      },
      {
        name: "Sauces & Cooking Pastes",
        spec: "(Ready-to-Use)",
        desc: "Ginger-garlic pastes, culinary simmer sauces, marinades & dips.",
      },
      {
        name: "Mushrooms & Specialty Vegetables",
        spec: "(Canned, Frozen, Dried)",
        desc: "Button mushrooms, oyster mushrooms, asparagus & exotic vegetables.",
      },
      {
        name: "Ready-to-Cook Vegetable Components",
        spec: "(Cuts, Blends, Mixes)",
        desc: "Pre-chopped customized mixes for commercial kitchens and retail kits.",
      },
      {
        name: "Food Ingredients for Manufacturers",
        spec: "(Purees, Pastes, Powders, IQF)",
        desc: "B2B industrial packs for ice creams, dairy, bakery, snacks and sauces.",
      },
    ],
    strengths: [
      "Abundant and diverse raw material base",
      "Established and expanding processing capacity",
      "Compliance with global food safety standards (FSSAI, HACCP, ISO, etc.)",
      "Cost-competitive and quality-consistent products",
      "Strong export performance and growing demand for Indian processed produce",
    ],
    importOpportunity: [
      "Specialty frozen fruits (berries, etc.)",
      "Exotic and off-season fruits & vegetables",
      "Specialty dried ingredients (e.g., mushrooms)",
      "Value-added vegetable ingredients (e.g., anti-oxidant rich blends)",
      "International branded retail products",
    ],
    expansionOpportunities: [
      "Enter new global markets and expand distribution",
      "Develop new formats (IQF, ready meals, clean-label)",
      "Strengthen private-label and contract manufacturing",
      "Tap into health, organic and plant-based food trends",
      "Invest in cold chain, processing and advanced packaging",
    ],
    growthDrivers: [
      "Rising demand for healthy, convenient foods",
      "Growth in retail, modern trade and e-commerce",
      "Increasing use in HoReCa (hotels, restaurants, catering)",
      "Longer shelf-life and reduced food wastage",
      "Growing preference for natural and clean-label products",
    ],
    applications: [
      "Retail & supermarket products",
      "Foodservice (Hotels, Restaurants, Catering)",
      "Ready meals and convenience foods",
      "Sauces, soups, snacks and bakery products",
      "Food manufacturing and ingredient supply",
    ],
  },
};

export default function ProcessedFruitsVegetablesMarketAnalysis() {
  const { slug } = useParams();
  const currentKey = slug && segmentData[slug] ? slug : "processed-fruits-vegetables";
  const data = segmentData[currentKey] || segmentData["processed-fruits-vegetables"];

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showOverviewModal, setShowOverviewModal] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#020B16] text-[#F4F5F6]">
      {/* ================= TOP BREADCRUMB ================= */}
      <div className="border-b border-[#D69A2B]/20 bg-[#031120] px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1650px] items-center gap-2 text-[16px] text-[#A6B2BE]">
          <Link to="/" className="text-[#A6B2BE] transition hover:text-[#D69A2B]">
            Home
          </Link>
          <ChevronRight size={16} />
          <Link to="/market-analyses" className="text-[#A6B2BE] transition hover:text-[#D69A2B]">
            Market Analyses
          </Link>
          <ChevronRight size={16} />
          <Link to="/market-analyses/food-processing" className="text-[#A6B2BE] transition hover:text-[#D69A2B]">
            Food Processing
          </Link>
          <ChevronRight size={16} />
          <span className="font-semibold text-[#F0C168]">{data.name}</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1650px] px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* ================= HERO BANNER ================= */}
        <div className="relative overflow-hidden rounded-[14px] border border-[#D69A2B]/60 bg-gradient-to-r from-[#031326] via-[#051C36] to-[#04152A] p-6 shadow-[0_12px_45px_rgba(0,0,0,0.45)] sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              {/* Heading Badge */}
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#D69A2B]/40 bg-[#D69A2B]/10 px-3 py-1.5 text-[#F0C168]">
                <Apple size={24} className="text-[#F0C168]" />
                <span className="font-serif text-[26px] sm:text-[32px] font-bold tracking-wider uppercase text-white">
                  {data.name}
                </span>
              </div>

              <h1 className="mt-2 text-[18px] sm:text-[20px] font-semibold text-[#F0C168]">
                {data.tagline}
              </h1>

              <p className="mt-3 text-[16px] leading-relaxed text-[#CBD5E1]">
                {data.description}
              </p>

              {/* 5 Feature Badges */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {data.badges.map(({ title, icon: Icon }) => (
                  <div
                    key={title}
                    className="flex items-center gap-2 rounded-lg border border-[#D69A2B]/30 bg-[#071D34]/80 px-2.5 py-2.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#D69A2B]/20 text-[#F0C168]">
                      <Icon size={16} />
                    </span>
                    <span className="text-[16px] font-medium leading-snug text-white">
                      {title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Fresh produce and preserved jars visual */}
            <div className="relative overflow-hidden rounded-xl border border-[#D69A2B]/40 shadow-2xl">
              <img
                src={agroMapImg}
                alt="Processed Fruits and Vegetables Jars and Produce"
                className="h-[260px] w-full object-cover object-center sm:h-[300px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020B16] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg border border-[#D69A2B]/40 bg-[#04152A]/90 px-4 py-2 backdrop-blur">
                <span className="text-[16px] font-semibold text-[#F0C168]">
                  Export-Grade IQF, Purees & Gourmet Jars
                </span>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[16px] font-medium text-emerald-300">
                  Global Standards
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= INDUSTRY AT A GLANCE (GOLD RIBBON) ================= */}
        <div className="flex flex-col overflow-hidden rounded-[12px] border border-[#D69A2B]/50 bg-[#041527] shadow-[0_8px_30px_rgba(0,0,0,0.35)] xl:flex-row">
          {/* Gold Header Ribbon */}
          <div className="flex shrink-0 items-center justify-center bg-gradient-to-r from-[#D69A2B] to-[#B3791B] px-6 py-4 text-[#07111B] xl:w-[230px]">
            <div className="text-center">
              <span className="block font-serif text-[18px] font-bold tracking-wider uppercase leading-tight">
                INDUSTRY
              </span>
              <span className="block text-[16px] font-extrabold uppercase tracking-wide">
                AT A GLANCE
              </span>
            </div>
          </div>

          {/* 5 Highlight Cards Grid */}
          <div className="grid flex-1 grid-cols-2 divide-y divide-[#D69A2B]/20 sm:grid-cols-3 sm:divide-y-0 sm:divide-x xl:grid-cols-5">
            {data.industryAtAGlance.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-4 text-center flex flex-col justify-center items-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D69A2B]/20 text-[#F0C168] mb-2">
                    <Icon size={20} />
                  </span>
                  <span className="text-[16px] font-bold text-white leading-snug">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= 3-COLUMN ROW: OVERVIEW | MARKET GROWTH TREND | KEY TAKEAWAYS ================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Box 1: Industry Overview (4 Cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Building2 size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  INDUSTRY OVERVIEW
                </h2>
              </div>

              <div className="mt-4 overflow-hidden rounded-lg border border-[#D69A2B]/30">
                <img
                  src={industryFoodImg}
                  alt="Citrus and fruit processing line"
                  className="h-32 w-full object-cover"
                />
              </div>

              <p className="mt-4 text-[16px] leading-relaxed text-[#CBD5E1]">
                {data.overview}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => setShowOverviewModal(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D69A2B]/50 bg-[#071E36] px-4 py-2 text-[16px] font-semibold text-[#F0C168] transition hover:border-[#F0C168] hover:bg-[#0B2542]"
              >
                Read More
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Box 2: Market Growth Trend - Global Processed F&V (5 Cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#D69A2B]/25 pb-3">
                <div className="flex items-center gap-2">
                  <BarChart3 size={20} className="text-[#F0C168]" />
                  <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                    MARKET GROWTH TREND – GLOBAL PROCESSED F&V
                  </h2>
                </div>
              </div>

              {/* Bar Chart Container */}
              <div className="mt-4 flex flex-col justify-between rounded-lg border border-[#D69A2B]/20 bg-[#020D1A] p-4">
                <div className="flex items-center justify-between text-[16px] text-[#F0C168] font-semibold">
                  <span>Forecast Revenue (2024–2030)</span>
                  <div className="flex items-center gap-1.5 rounded-lg border border-[#D69A2B]/40 bg-[#D69A2B]/15 px-3 py-1">
                    <TrendingUp size={16} className="text-[#F0C168]" />
                    <span className="font-bold text-white">CAGR {data.cagr}</span>
                    <span className="text-[16px] text-[#CBD5E1]">{data.cagrPeriod}</span>
                  </div>
                </div>

                {/* 7-year growth bars */}
                <div className="mt-8 flex h-40 items-end justify-between gap-2 px-1 pb-2">
                  {data.growthData.map((bar) => (
                    <div key={bar.year} className="flex flex-1 flex-col items-center gap-1.5">
                      <span className="text-[16px] font-bold text-white whitespace-nowrap text-center">
                        {bar.value}
                      </span>
                      <div
                        style={{ height: bar.height }}
                        className={`w-full rounded-t-md transition-all duration-500 ${
                          bar.highlight
                            ? "bg-gradient-to-t from-[#B3791B] to-[#F0C168] shadow-[0_0_12px_rgba(240,193,104,0.4)]"
                            : "bg-[#D69A2B]/60"
                        }`}
                      />
                      <span className="text-[16px] text-[#CBD5E1] font-semibold">{bar.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Box 3: Key Takeaways (3 Cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Award size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  KEY TAKEAWAYS
                </h2>
              </div>

              <ul className="mt-4 space-y-3">
                {data.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ================= PRODUCT PORTFOLIO (16 TILES) ================= */}
        <div className="rounded-[14px] border border-[#D69A2B]/50 bg-[#041527] p-6 shadow-xl">
          <div className="flex flex-col justify-between gap-2 border-b border-[#D69A2B]/25 pb-4 md:flex-row md:items-center">
            <div className="flex items-center gap-2.5">
              <Apple size={24} className="text-[#F0C168]" />
              <div>
                <h2 className="font-serif text-[22px] font-bold uppercase text-white sm:text-[24px]">
                  PROCESSED FRUITS & VEGETABLES – PRODUCT PORTFOLIO
                </h2>
              </div>
            </div>
            <p className="text-[16px] text-[#CBD5E1] max-w-2xl">
              A comprehensive portfolio of processed fruit and vegetable products for retail, foodservice, industrial and ingredient applications.
            </p>
          </div>

          {/* 16 Tiles Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {data.productPortfolio.map((item) => (
              <div
                key={item.name}
                onClick={() => setSelectedProduct(item)}
                className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-[#D69A2B]/30 bg-[#071D34]/70 p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#F0C168] hover:bg-[#092645] hover:shadow-[0_8px_20px_rgba(214,154,43,0.18)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D69A2B]/40 bg-[#D69A2B]/10 text-[#F0C168] transition group-hover:scale-110 group-hover:bg-[#D69A2B]/20">
                  <Apple size={22} />
                </span>
                <h3 className="mt-2.5 text-[16px] font-bold leading-tight text-white group-hover:text-[#F0C168]">
                  {item.name}
                </h3>
                <span className="mt-1 text-[16px] text-[#A6B2BE] leading-tight">
                  {item.spec}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= 3-COLUMN ROW: STRENGTH | GLOBAL DEMAND | IMPORT OPPORTUNITY ================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Box 1: India's Strength & Export Potential (4 cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <ShieldCheck size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  INDIA&apos;S STRENGTH & EXPORT POTENTIAL
                </h2>
              </div>

              {/* Mangoes in crate image */}
              <div className="mt-3 overflow-hidden rounded-lg border border-[#D69A2B]/25">
                <img
                  src={agroMapImg}
                  alt="Harvested mangoes and fresh produce"
                  className="h-28 w-full object-cover"
                />
              </div>

              <ul className="mt-4 space-y-2.5">
                {data.strengths.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Box 2: Global Demand & Key Markets (4 cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Globe2 size={20} className="text-[#F0C168]" />
                <div>
                  <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                    GLOBAL DEMAND & KEY MARKETS
                  </h2>
                  <span className="text-[16px] text-[#A6B2BE]">High demand across major importing regions.</span>
                </div>
              </div>

              <div className="mt-3 overflow-hidden rounded-lg border border-[#D69A2B]/20">
                <img
                  src={globalTradeMapImg}
                  alt="Global Trade Route Map"
                  className="h-28 w-full object-cover"
                />
              </div>

              <ul className="mt-4 space-y-2">
                {[
                  "North America",
                  "Europe",
                  "Middle East",
                  "Asia-Pacific",
                  "Africa",
                  "Latin America",
                ].map((mkt) => (
                  <li key={mkt} className="flex items-center justify-between border-b border-white/5 pb-1.5 last:border-0 last:pb-0">
                    <span className="text-[16px] text-white flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#F0C168]" />
                      {mkt}
                    </span>
                    <span className="text-[16px] text-emerald-400 font-semibold">High Growth</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Box 3: Import Opportunity – Into India (4 cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Scale size={20} className="text-[#F0C168]" />
                <div>
                  <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                    IMPORT OPPORTUNITY – INTO INDIA
                  </h2>
                  <span className="text-[16px] text-[#A6B2BE]">Key processed F&V products with demand in India.</span>
                </div>
              </div>

              {/* Mixed berries image */}
              <div className="mt-3 overflow-hidden rounded-lg border border-[#D69A2B]/25">
                <img
                  src={industryFoodImg}
                  alt="Berries and exotic fruit ingredients"
                  className="h-28 w-full object-cover"
                />
              </div>

              <ul className="mt-4 space-y-2.5">
                {data.importOpportunity.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ================= 3-BOTTOM BOXES: EXPANSION OPPORTUNITIES | KEY GROWTH DRIVERS | PRODUCT APPLICATIONS ================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Box 1: Expansion Opportunities */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <TrendingUp size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  EXPANSION OPPORTUNITIES
                </h2>
              </div>

              <ul className="mt-4 space-y-2.5">
                {data.expansionOpportunities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Box 2: Key Growth Drivers */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Sprout size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  KEY GROWTH DRIVERS
                </h2>
              </div>

              <ul className="mt-4 space-y-2.5">
                {data.growthDrivers.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Box 3: Product Applications */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <UtensilsCrossed size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  PRODUCT APPLICATIONS
                </h2>
              </div>

              <ul className="mt-4 space-y-2.5">
                {data.applications.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR: EXPLORE GLOBAL BUYERS FOR PROCESSED FRUITS & VEGETABLES ================= */}
        <div className="flex flex-col items-center justify-between gap-5 rounded-[14px] border border-[#D69A2B]/60 bg-gradient-to-r from-[#031326] via-[#061D36] to-[#031326] p-6 shadow-2xl lg:flex-row">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#D69A2B] bg-[#D69A2B]/20 text-[#F0C168]">
              <Apple size={30} />
            </span>
            <div>
              <h3 className="font-serif text-[20px] font-bold uppercase text-white sm:text-[22px]">
                EXPLORE GLOBAL BUYERS FOR PROCESSED FRUITS & VEGETABLES
              </h3>
              <p className="text-[16px] text-[#CBD5E1]">
                Connect with international importers, retailers, distributors and food manufacturers looking to source processed and value-added fruits & vegetables from India.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/trade-intelligence"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D69A2B] bg-gradient-to-r from-[#F0C168] via-[#D69A2B] to-[#C28520] px-6 py-3.5 text-[16px] font-bold text-[#07111B] shadow-[0_8px_24px_rgba(214,154,43,0.3)] transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <Search size={18} />
              Explore Global Buyers
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/create-account"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D69A2B]/60 bg-[#071E36] px-5 py-3.5 text-[16px] font-semibold text-[#F4F5F6] transition hover:border-[#F0C168] hover:bg-[#0B2542]"
            >
              <FileText size={18} />
              View Buyer Requirements (RFQs)
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* ================= MODAL: PRODUCT DETAILS ================= */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[540px] rounded-2xl border border-[#D69A2B]/60 bg-[#05172C] p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D69A2B]/20 text-[#F0C168]">
                  <Apple size={26} />
                </span>
                <div>
                  <span className="text-[16px] text-[#F0C168] uppercase font-semibold">
                    Product Specification
                  </span>
                  <h3 className="font-serif text-[22px] font-bold text-white">
                    {selectedProduct.name}
                  </h3>
                  <span className="text-[16px] text-[#A6B2BE] font-medium">
                    {selectedProduct.spec}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="rounded-lg border border-white/10 p-2 text-white hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-4 text-[16px] leading-relaxed text-[#E2E8F0]">
              {selectedProduct.desc}
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-[#020D1A] p-4">
              <h4 className="text-[16px] font-bold text-[#F0C168]">Quality & Export Assurance</h4>
              <ul className="mt-2 space-y-2 text-[16px] text-[#CBD5E1]">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-emerald-400" /> Compliant with US FDA, APEDA, FSSAI & BRCGS standards
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-emerald-400" /> Aseptic packaging / bulk industrial drums / retail glass jars
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-emerald-400" /> Temperature-controlled reefer containers for overseas transit
                </li>
              </ul>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="rounded-lg border border-white/20 px-4 py-2.5 text-[16px] text-white hover:bg-white/10"
              >
                Close
              </button>
              <Link
                to="/trade-intelligence"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#F0C168] to-[#D69A2B] px-5 py-2.5 text-[16px] font-bold text-[#07111B]"
              >
                Source Suppliers
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: INDUSTRY OVERVIEW DETAILED ================= */}
      {showOverviewModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-[680px] overflow-y-auto rounded-2xl border border-[#D69A2B]/60 bg-[#05172C] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-serif text-[22px] font-bold text-white">
                Processed Fruits & Vegetables Ecosystem in India
              </h3>
              <button
                type="button"
                onClick={() => setShowOverviewModal(false)}
                className="rounded-lg border border-white/10 p-2 text-white hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-[16px] text-[#CBD5E1]">
              <p>
                India ranks 2nd globally in fruit and vegetable production. Key processing clusters in Maharashtra (Alphonso & Totapuri mangoes, onions, grapes), Gujarat (bananas, potatoes), Andhra Pradesh (papaya, tomatoes), and Punjab (potatoes, green peas) feed modern aseptic processing and IQF freeze facilities.
              </p>
              <div className="rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-4">
                <h4 className="font-bold text-[#F0C168]">Export Strengths</h4>
                <p className="mt-1">
                  Indian mango pulps (Totapuri, Alphonso, Kesar) hold over 50% share in Middle East and European beverage formulation markets. IQF sweet corn and green peas are exported worldwide.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowOverviewModal(false)}
                className="rounded-lg border border-white/20 px-4 py-2 text-[16px] text-white hover:bg-white/10"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
