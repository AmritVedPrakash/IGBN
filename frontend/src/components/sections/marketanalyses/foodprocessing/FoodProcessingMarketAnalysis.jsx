import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UtensilsCrossed,
  FlaskConical,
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
  Apple,
  Wheat,
  Coffee,
  ShoppingBag,
} from "lucide-react";

import industryFoodImg from "../../../../assets/factory-tours/industry-food-beverages.jpg";
import globalTradeMapImg from "../../../../assets/homebg/global-trade-map.png";
import fmcgMapImg from "../../../../assets/homebg/fmcg-map.png";
import agroMapImg from "../../../../assets/homebg/agro-map.png";

// 16 Food Processing Product Segments (Our Sectors)
const foodSegments = [
  {
    name: "Processed Fruits & Vegetables",
    slug: "processed-fruits-vegetables",
    icon: Apple,
    desc: "Fruit pulps, purees, concentrates, IQF fruits, canned vegetables, pickles & dehydrated foods.",
  },
  {
    name: "Ready-to-Eat Foods",
    slug: "ready-to-eat-foods",
    icon: UtensilsCrossed,
    desc: "Retort packaged curries, ready meals, biryanis, canned gravies & heat-and-eat delicacies.",
  },
  {
    name: "Ready-to-Cook Foods",
    slug: "ready-to-cook-foods",
    icon: Wheat,
    desc: "Instant gravy mixes, paratha & samosa bases, marinades, meal kits & baking premixes.",
  },
  {
    name: "Dairy Products (Value Added)",
    slug: "dairy-products-value-added",
    icon: Droplets,
    desc: "Ghee, paneer, cheese, butter, condensed milk, dairy whiteners & probiotic yogurts.",
  },
  {
    name: "Grains & Cereals (Value Added)",
    slug: "grains-cereals-value-added",
    icon: Wheat,
    desc: "Flaked grains, breakfast cereals, extruded pasta, noodles, quinoa & specialty flours.",
  },
  {
    name: "Snacks & Namkeen",
    slug: "snacks-namkeen",
    icon: ShoppingBag,
    desc: "Traditional Indian bhujia, roasted nuts, extruded snacks, potato chips & trail mixes.",
  },
  {
    name: "Spices & Seasonings",
    slug: "spices-seasonings",
    icon: Sparkles,
    desc: "Ground spice blends, curry powders, oleoresins, organic single-origin spices & rubs.",
  },
  {
    name: "Sauces & Condiments",
    slug: "sauces-condiments",
    icon: Droplets,
    desc: "Tomato pastes, culinary sauces, ketchups, chutneys, mayonnaise & dipping dressings.",
  },
  {
    name: "Bakery & Confectionery",
    slug: "bakery-confectionery",
    icon: Boxes,
    desc: "Cookies, biscuits, artisan breads, rusks, cakes, chocolates & confectionery treats.",
  },
  {
    name: "Plant-Based Foods",
    slug: "plant-based-foods",
    icon: Leaf,
    desc: "Plant-based meat alternatives, soy proteins, oat/almond milks & vegan dairy substitutes.",
  },
  {
    name: "Frozen & Chilled Foods",
    slug: "frozen-chilled-foods",
    icon: Package,
    desc: "IQF vegetables, frozen snacks, ready appetizers, desserts & blast-frozen meal platters.",
  },
  {
    name: "Food Ingredients & Additives",
    slug: "food-ingredients-additives",
    icon: Beaker,
    desc: "Emulsifiers, natural preservatives, stabilizers, food colors, starches & texturizers.",
  },
  {
    name: "Nutraceuticals & Functional Foods",
    slug: "nutraceuticals-functional-foods",
    icon: Award,
    desc: "Fortified supplements, dietary fibers, botanical extracts, herbal infusions & protein blends.",
  },
  {
    name: "Packaged Staples (Pulses, Rice, etc.)",
    slug: "packaged-staples",
    icon: Layers,
    desc: "Sortex cleaned basmati rice, organic pulses, cold-pressed oils & unrefined sugars.",
  },
  {
    name: "Private Label & Contract Manufacturing",
    slug: "private-label-contract-manufacturing",
    icon: Factory,
    desc: "Turnkey OEM packaging, private label solutions for global supermarket brands & retail chains.",
  },
  {
    name: "Organic & Clean-Label Foods",
    slug: "organic-clean-label-foods",
    icon: Sprout,
    desc: "Certified organic packaged foods, non-GMO, zero chemical residue & clean-label consumer goods.",
  },
];

// Key Processing Clusters in India
const processingClusters = [
  {
    state: "Punjab",
    hub: "Dairy, Packaged Foods & Grains (Ludhiana, Jalandhar, Mohali)",
  },
  {
    state: "Maharashtra",
    hub: "Processed Foods, Snacks & Fruit Pulps (Pune, Nashik, Jalgaon, Ratnagiri)",
  },
  {
    state: "Gujarat",
    hub: "Food Ingredients, Spices & Edible Oils (Anand, Ahmedabad, Surat, Rajkot)",
  },
  {
    state: "Andhra Pradesh",
    hub: "Ready-to-Eat, RTE/RTC & Seafood Processing (Chittoor, Visakhapatnam, Kakinada)",
  },
  {
    state: "Tamil Nadu",
    hub: "Food Processing, Ingredients & Beverages (Coimbatore, Chennai, Madurai)",
  },
];

// Export Opportunities Table Data
const exportOpportunities = [
  { segment: "Processed Fruits & Vegetables", demand: "Very High", opportunity: "Growing", statusColor: "text-emerald-400" },
  { segment: "Ready-to-Eat / Ready-to-Cook", demand: "High", opportunity: "High", statusColor: "text-[#F0C168]" },
  { segment: "Snacks & Namkeen", demand: "High", opportunity: "Strong", statusColor: "text-emerald-400" },
  { segment: "Spices & Seasonings", demand: "Very High", opportunity: "Growing", statusColor: "text-emerald-400" },
  { segment: "Bakery & Confectionery", demand: "High", opportunity: "Long-term", statusColor: "text-sky-400" },
];

export default function FoodProcessingMarketAnalysis() {
  const navigate = useNavigate();
  const [selectedSegment, setSelectedSegment] = useState(null);
  const [showOverviewModal, setShowOverviewModal] = useState(false);
  const [showDetailedOppModal, setShowDetailedOppModal] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#020B16] text-[#F4F5F6]">
      {/* ================= TOP BREADCRUMB / ACCENT BAR ================= */}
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
          <span className="font-semibold text-[#F0C168]">Food Processing</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1650px] px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* ================= HERO SECTION ================= */}
        <div className="relative overflow-hidden rounded-[14px] border border-[#D69A2B]/60 bg-gradient-to-r from-[#031326] via-[#051C36] to-[#04152A] p-6 shadow-[0_12px_45px_rgba(0,0,0,0.45)] sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              {/* Heading Badge */}
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#D69A2B]/40 bg-[#D69A2B]/10 px-3 py-1.5 text-[#F0C168]">
                <UtensilsCrossed size={22} className="text-[#F0C168]" />
                <span className="font-serif text-[26px] sm:text-[32px] font-bold tracking-wider uppercase text-white">
                  FOOD PROCESSING
                </span>
              </div>

              <h1 className="mt-2 text-[18px] sm:text-[20px] font-semibold text-[#F0C168]">
                Value-Added Food Solutions from India for Global Markets.
              </h1>

              <p className="mt-3 text-[16px] leading-relaxed text-[#CBD5E1]">
                A fast-growing sector offering processed, packaged and ready-to-eat food products
                with a strong focus on quality, food safety, taste, longer shelf life and global
                consumer demand.
              </p>

              {/* 5 Feature Badges */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {[
                  { title: "Wide Product Range", icon: Layers },
                  { title: "Quality & Food Safety", icon: ShieldCheck },
                  { title: "Value Addition", icon: TrendingUp },
                  { title: "Sustainable Sourcing", icon: Leaf },
                  { title: "Global Market Ready", icon: Globe2 },
                ].map(({ title, icon: Icon }) => (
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

            {/* Food Processing Factory / Conveyor Visual */}
            <div className="relative overflow-hidden rounded-xl border border-[#D69A2B]/40 shadow-2xl">
              <img
                src={industryFoodImg}
                alt="Modern Automated Food Processing Line"
                className="h-[260px] w-full object-cover object-center sm:h-[300px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020B16] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg border border-[#D69A2B]/40 bg-[#04152A]/90 px-4 py-2 backdrop-blur">
                <span className="text-[16px] font-semibold text-[#F0C168]">
                  Automated Sorting, Canning & Packaging Lines
                </span>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[16px] font-medium text-emerald-300">
                  Export Grade
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= FOOD PROCESSING AT A GLANCE (KPI BAR) ================= */}
        <div className="flex flex-col overflow-hidden rounded-[12px] border border-[#D69A2B]/50 bg-[#041527] shadow-[0_8px_30px_rgba(0,0,0,0.35)] xl:flex-row">
          {/* Gold Header Ribbon */}
          <div className="flex shrink-0 items-center justify-center bg-gradient-to-r from-[#D69A2B] to-[#B3791B] px-6 py-4 text-[#07111B] xl:w-[230px]">
            <div className="text-center">
              <span className="block font-serif text-[18px] font-bold tracking-wider uppercase leading-tight">
                FOOD PROCESSING
              </span>
              <span className="block text-[16px] font-extrabold uppercase tracking-wide">
                AT A GLANCE
              </span>
            </div>
          </div>

          {/* 6 KPI Cards Grid */}
          <div className="grid flex-1 grid-cols-2 divide-y divide-[#D69A2B]/20 sm:grid-cols-3 sm:divide-y-0 sm:divide-x xl:grid-cols-6">
            {[
              {
                value: "US$ 437 Bn",
                label: "India Market Size (2024)",
                icon: BarChart3,
              },
              {
                value: "US$ 3.8 Tn",
                label: "Global Market Size (2024)",
                icon: Globe2,
              },
              {
                value: "6.9%",
                label: "Global CAGR (2024–2030)",
                icon: TrendingUp,
              },
              {
                value: "US$ 42.6 Bn",
                label: "India Exports (2023–24)",
                icon: Ship,
              },
              {
                value: "US$ 24.1 Bn",
                label: "India Imports (2023–24)",
                icon: Package,
              },
              {
                value: "5th",
                label: "Global Rank (Food Processing)",
                icon: Award,
              },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="p-4 text-center flex flex-col justify-center">
                  <div className="flex items-center justify-center gap-1.5 text-[#F0C168]">
                    <Icon size={18} />
                    <span className="font-serif text-[20px] font-bold text-white sm:text-[22px]">
                      {kpi.value}
                    </span>
                  </div>
                  <span className="mt-1 text-[16px] text-[#CBD5E1]">{kpi.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= 3-COLUMN ROW: OVERVIEW | SNAPSHOT & CHART | KEY TAKEAWAYS ================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Industry Overview (4 Cols) */}
          <div className="flex flex-col justify-between rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-4">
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
                  alt="Quality check in food processing plant"
                  className="h-32 w-full object-cover"
                />
              </div>

              <p className="mt-4 text-[16px] leading-relaxed text-[#CBD5E1]">
                India&apos;s food processing sector converts agricultural and food raw materials into
                value-added food products such as ready-to-eat, ready-to-cook, processed foods,
                packaged foods, snacks, bakery and confectionery for global markets.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between pt-3 border-t border-white/10">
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

          {/* Card 2: Market Snapshot & India Food Growth Chart (5 Cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <BarChart3 size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  MARKET SNAPSHOT
                </h2>
              </div>
              <p className="mt-1 text-[16px] text-[#A6B2BE]">
                Key market indicators and growth trend.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Metrics list */}
                <div className="space-y-2.5 rounded-lg border border-[#D69A2B]/20 bg-[#020D1A] p-3.5">
                  {[
                    { label: "Market Size (India)", val: "US$ 437 Bn" },
                    { label: "Global Market Size", val: "US$ 3.8 Tn" },
                    { label: "Export Value", val: "US$ 42.6 Bn" },
                    { label: "Import Value", val: "US$ 24.1 Bn" },
                    { label: "CAGR (Global)", val: "6.9% (2024–2030)" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-2 border-b border-white/5 pb-1.5 last:border-0 last:pb-0"
                    >
                      <span className="flex items-center gap-1.5 text-[16px] text-[#CBD5E1]">
                        <CheckCircle2 size={15} className="text-[#F0C168]" />
                        {item.label}
                      </span>
                      <span className="text-[16px] font-bold text-white whitespace-nowrap">
                        {item.val}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bar Chart: India Food Processing Market Growth */}
                <div className="flex flex-col justify-between rounded-lg border border-[#D69A2B]/20 bg-[#020D1A] p-3.5 text-center">
                  <div className="flex items-center justify-between text-[16px] font-semibold text-[#F0C168]">
                    <span>India Food Processing Market Growth</span>
                    <TrendingUp size={16} />
                  </div>

                  <div className="mt-6 flex h-36 items-end justify-between gap-3 px-2 pb-2">
                    {[
                      { year: "2022", value: "312 Bn", height: "55%" },
                      { year: "2023", value: "353 Bn", height: "65%" },
                      { year: "2024", value: "437 Bn", height: "78%" },
                      { year: "2030 (P)", value: "548 Bn", height: "95%", highlight: true },
                    ].map((bar) => (
                      <div key={bar.year} className="flex flex-1 flex-col items-center gap-1.5">
                        <span className="text-[16px] font-bold text-white whitespace-nowrap">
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
                        <span className="text-[16px] text-[#CBD5E1]">{bar.year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Key Takeaways (3 Cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Award size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  KEY TAKEAWAYS
                </h2>
              </div>

              <ul className="mt-4 space-y-3.5">
                {[
                  "Large and fast-growing market driven by rapid urbanization and dietary shifts.",
                  "Strong export potential across multiple value-added product categories.",
                  "Rising global demand for value-added, clean-label and convenient foods.",
                  "Policy support, mega food parks, and substantial investment incentives (PLI).",
                ].map((takeaway, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ================= FOOD PROCESSING PRODUCT SEGMENTS - OUR SECTORS ================= */}
        <div className="rounded-[14px] border border-[#D69A2B]/50 bg-[#041527] p-6 shadow-xl">
          <div className="flex flex-col justify-between gap-2 border-b border-[#D69A2B]/25 pb-4 md:flex-row md:items-center">
            <div className="flex items-center gap-2.5">
              <FlaskConical size={24} className="text-[#F0C168]" />
              <div>
                <h2 className="font-serif text-[22px] font-bold uppercase text-white sm:text-[24px]">
                  FOOD PROCESSING PRODUCT SEGMENTS – OUR SECTORS
                </h2>
              </div>
            </div>
            <p className="text-[16px] text-[#CBD5E1] max-w-2xl">
              A comprehensive portfolio across processed and value-added food products catering to
              global consumer demand.
            </p>
          </div>

          {/* 16 Segments Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {foodSegments.map((segment) => {
              const Icon = segment.icon;
              return (
                <div
                  key={segment.name}
                  onClick={() => {
                    if (segment.slug === "processed-fruits-vegetables") {
                      navigate("/market-analyses/food-processing/processed-fruits-vegetables");
                    } else if (segment.slug) {
                      navigate(`/market-analyses/food-processing/segment/${segment.slug}`);
                    } else {
                      setSelectedSegment(segment);
                    }
                  }}
                  className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-[#D69A2B]/30 bg-[#071D34]/70 p-3.5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#F0C168] hover:bg-[#092645] hover:shadow-[0_8px_20px_rgba(214,154,43,0.18)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D69A2B]/40 bg-[#D69A2B]/10 text-[#F0C168] transition group-hover:scale-110 group-hover:bg-[#D69A2B]/20">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-3 text-[16px] font-bold leading-tight text-white group-hover:text-[#F0C168]">
                    {segment.name}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= 4-COLUMN ROW: SUPPLY STRENGTH | KEY CLUSTERS | GLOBAL DEMAND | EXPORT OPPORTUNITIES ================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          {/* Box 1: India's Strength & Export Potential */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <ShieldCheck size={20} className="text-[#F0C168]" />
                <h3 className="font-serif text-[18px] font-bold uppercase text-white">
                  INDIA&apos;S STRENGTH & EXPORT POTENTIAL
                </h3>
              </div>

              {/* Spices / Agriculture bowl visual */}
              <div className="mt-3 overflow-hidden rounded-lg border border-[#D69A2B]/25">
                <img
                  src={agroMapImg}
                  alt="Agricultural and spices produce"
                  className="h-28 w-full object-cover"
                />
              </div>

              <ul className="mt-4 space-y-2.5">
                {[
                  "Abundant and diverse raw material base",
                  "Advanced processing & packaging facilities",
                  "Cost-competitive and scalable production",
                  "Strong food safety & quality standards (FSSAI, HACCP, ISO, etc.)",
                  "Exports to 180+ countries",
                  "Growing demand for Indian ethnic and value-added foods",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Box 2: Key Processing Clusters */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <MapPin size={20} className="text-[#F0C168]" />
                <div>
                  <h3 className="font-serif text-[18px] font-bold uppercase text-white">
                    KEY PROCESSING CLUSTERS
                  </h3>
                  <span className="text-[16px] text-[#A6B2BE]">Major hubs across India</span>
                </div>
              </div>

              {/* Cluster items with location dots */}
              <div className="mt-4 space-y-2.5">
                {processingClusters.map((cluster) => (
                  <div key={cluster.state} className="rounded-md border border-white/5 bg-[#020D1A] p-2.5">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[16px] font-bold text-[#F0C168]">
                        <span className="h-2 w-2 rounded-full bg-[#F0C168]" />
                        {cluster.state}
                      </span>
                    </div>
                    <p className="mt-1 text-[16px] leading-snug text-[#CBD5E1]">
                      {cluster.hub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Box 3: Global Demand & Trade Flows */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Globe2 size={20} className="text-[#F0C168]" />
                <div>
                  <h3 className="font-serif text-[18px] font-bold uppercase text-white">
                    GLOBAL DEMAND & TRADE FLOWS
                  </h3>
                  <span className="text-[16px] text-[#A6B2BE]">Top importing regions and demand potential</span>
                </div>
              </div>

              <div className="mt-3 overflow-hidden rounded-lg border border-[#D69A2B]/20">
                <img
                  src={globalTradeMapImg}
                  alt="Global Trade Flows"
                  className="h-28 w-full object-cover"
                />
              </div>

              {/* Regional Percentages Grid */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center sm:grid-cols-6">
                {[
                  { region: "North America", pct: "26%" },
                  { region: "Europe", pct: "30%" },
                  { region: "Middle East", pct: "12%" },
                  { region: "Asia-Pacific", pct: "20%" },
                  { region: "Africa", pct: "7%" },
                  { region: "Others", pct: "5%" },
                ].map((item) => (
                  <div key={item.region} className="rounded border border-[#D69A2B]/25 bg-[#020D1A] p-1.5">
                    <span className="block text-[16px] font-bold text-[#F0C168]">{item.pct}</span>
                    <span className="block text-[16px] text-[#A6B2BE] leading-tight truncate">
                      {item.region}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Box 4: Export Opportunities Table */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <TrendingUp size={20} className="text-[#F0C168]" />
                <div>
                  <h3 className="font-serif text-[18px] font-bold uppercase text-white">
                    EXPORT OPPORTUNITIES
                  </h3>
                  <span className="text-[16px] text-[#A6B2BE]">High-potential product segments</span>
                </div>
              </div>

              <div className="mt-3 overflow-hidden rounded-lg border border-white/10">
                <table className="w-full text-left text-[16px]">
                  <thead className="bg-[#020D1A] text-[#F0C168] border-b border-white/10">
                    <tr>
                      <th className="p-2 font-semibold">Product Segment</th>
                      <th className="p-2 font-semibold">Global Demand</th>
                      <th className="p-2 font-semibold">Opportunity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {exportOpportunities.map((row) => (
                      <tr key={row.segment} className="hover:bg-white/5">
                        <td className="p-2 text-white font-medium">{row.segment}</td>
                        <td className="p-2 text-[#CBD5E1]">{row.demand}</td>
                        <td className={`p-2 font-bold ${row.statusColor}`}>{row.opportunity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowDetailedOppModal(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[#D69A2B] bg-gradient-to-r from-[#D69A2B] to-[#B3791B] py-2.5 text-[16px] font-bold text-[#07111B] shadow transition hover:brightness-105"
            >
              View Detailed Opportunities
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* ================= MARKET INTELLIGENCE (3 TILES) ================= */}
        <div className="rounded-[14px] border border-[#D69A2B]/50 bg-[#041527] p-6 shadow-xl">
          <div className="flex items-center gap-2.5 border-b border-[#D69A2B]/25 pb-4">
            <BarChart3 size={24} className="text-[#F0C168]" />
            <div>
              <h2 className="font-serif text-[22px] font-bold uppercase text-white sm:text-[24px]">
                MARKET INTELLIGENCE
              </h2>
              <p className="text-[16px] text-[#CBD5E1]">
                Global trade trends, demand drivers and market opportunities for food processing.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Tile 1: Trade Trends */}
            <div className="rounded-xl border border-[#D69A2B]/30 bg-[#020D1A] p-5">
              <h3 className="font-serif text-[18px] font-bold text-[#F0C168] uppercase border-b border-white/10 pb-2">
                TRADE TRENDS
              </h3>
              <div className="mt-4 space-y-3">
                {[
                  { label: "Global Trade (2024)", val: "US$ 3.8 Tn" },
                  { label: "Global Exports", val: "US$ 392 Bn" },
                  { label: "Global Imports", val: "US$ 315 Bn" },
                  { label: "Trade Growth (CAGR)", val: "6.9% (2024–2030)" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="flex items-center gap-2 text-[16px] text-[#CBD5E1]">
                      <Globe2 size={16} className="text-[#F0C168]" />
                      {item.label}
                    </span>
                    <span className="text-[16px] font-bold text-white">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tile 2: Demand Drivers */}
            <div className="rounded-xl border border-[#D69A2B]/30 bg-[#020D1A] p-5">
              <h3 className="font-serif text-[18px] font-bold text-[#F0C168] uppercase border-b border-white/10 pb-2">
                DEMAND DRIVERS
              </h3>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Rising demand for convenient & ready-to-eat foods globally.",
                  "Increasing focus on healthy, nutritious & clean-label foods.",
                  "Growth in retail, modern trade & e-commerce channels.",
                  "Surge in demand for ethnic & Indian cuisine globally.",
                  "Expansion of private-label sourcing by international retailers.",
                ].map((driver, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{driver}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tile 3: Market Opportunities */}
            <div className="rounded-xl border border-[#D69A2B]/30 bg-[#020D1A] p-5">
              <h3 className="font-serif text-[18px] font-bold text-[#F0C168] uppercase border-b border-white/10 pb-2">
                MARKET OPPORTUNITIES
              </h3>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Expand exports to USA, EU, UK, Middle East and ASEAN markets.",
                  "Develop value-added and convenience food product lines.",
                  "Tap into health, organic and functional food categories.",
                  "Partner for private label and contract manufacturing.",
                  "Leverage India's diverse agro resources and authentic recipes.",
                ].map((opp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{opp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR: EXPLORE GLOBAL BUYERS FOR FOOD PROCESSING ================= */}
        <div className="flex flex-col items-center justify-between gap-5 rounded-[14px] border border-[#D69A2B]/60 bg-gradient-to-r from-[#031326] via-[#061D36] to-[#031326] p-6 shadow-2xl lg:flex-row">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#D69A2B] bg-[#D69A2B]/20 text-[#F0C168]">
              <UtensilsCrossed size={30} />
            </span>
            <div>
              <h3 className="font-serif text-[20px] font-bold uppercase text-white sm:text-[22px]">
                EXPLORE GLOBAL BUYERS FOR FOOD PROCESSING
              </h3>
              <p className="text-[16px] text-[#CBD5E1]">
                Connect with international importers, retailers, distributors and private-label buyers looking to source processed and value-added food products from India.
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

      {/* ================= MODAL: SEGMENT DETAILS ================= */}
      {selectedSegment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[560px] rounded-2xl border border-[#D69A2B]/60 bg-[#05172C] p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D69A2B]/20 text-[#F0C168]">
                  <UtensilsCrossed size={26} />
                </span>
                <div>
                  <span className="text-[16px] text-[#F0C168] uppercase font-semibold">
                    Food Processing Segment
                  </span>
                  <h3 className="font-serif text-[22px] font-bold text-white">
                    {selectedSegment.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSegment(null)}
                className="rounded-lg border border-white/10 p-2 text-white hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-4 text-[16px] leading-relaxed text-[#E2E8F0]">
              {selectedSegment.desc}
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-[#020D1A] p-4">
              <h4 className="text-[16px] font-bold text-[#F0C168]">Export Strengths & Standards</h4>
              <ul className="mt-2 space-y-2 text-[16px] text-[#CBD5E1]">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-emerald-400" /> Certified by US FDA, FSSAI, BRCGS, IFS & Halal / Kosher
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-emerald-400" /> Temperature-controlled cold chain and export container logistics
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-emerald-400" /> Customized private label retail packing and institutional bulk supply
                </li>
              </ul>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedSegment(null)}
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
                India&apos;s Food Processing Ecosystem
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
                India is one of the world&apos;s largest producers of milk, spices, cereals, pulses, fruits and vegetables. The food processing sector leverages this immense agricultural base through 24+ Mega Food Parks, cold chain clusters, and modern irradiation facilities.
              </p>
              <div className="rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-4">
                <h4 className="font-bold text-[#F0C168]">Production-Linked Incentives (PLI)</h4>
                <p className="mt-1">
                  Government of India&apos;s PLI scheme allocates over US$ 1.4 Bn to boost manufacturing capacities in Ready-to-Cook/Ready-to-Eat products, processed fruits and vegetables, marine products, and mozzarella cheese.
                </p>
              </div>
              <div className="rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-4">
                <h4 className="font-bold text-[#F0C168]">Quality Certifications & Compliance</h4>
                <p className="mt-1">
                  Exporters comply with APEDA, MPEDA, Spice Board, FSSAI, US-FDA and EU food import regulations ensuring zero contamination and extended shelf life.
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

      {/* ================= MODAL: DETAILED OPPORTUNITIES ================= */}
      {showDetailedOppModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-[720px] overflow-y-auto rounded-2xl border border-[#D69A2B]/60 bg-[#05172C] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-serif text-[22px] font-bold text-white">
                Detailed Export & Investment Opportunities in Food Processing
              </h3>
              <button
                type="button"
                onClick={() => setShowDetailedOppModal(false)}
                className="rounded-lg border border-white/10 p-2 text-white hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-[16px] text-[#CBD5E1]">
              <div className="rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-4">
                <h4 className="font-bold text-[#F0C168]">1. Ready-to-Eat (RTE) & Ready-to-Cook (RTC) Meals</h4>
                <p className="mt-1">
                  Global diaspora and mainstream consumers in North America and Europe are driving 14%+ annual growth in ambient shelf-stable ethnic curries, parathas, samosas and snacks.
                </p>
              </div>
              <div className="rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-4">
                <h4 className="font-bold text-[#F0C168]">2. IQF & Frozen Specialty Fruits/Vegetables</h4>
                <p className="mt-1">
                  Individual Quick Freezing (IQF) technology enables year-round export of mangoes, sweet corn, green peas, pomegranate arils, and okra with nutrient preservation.
                </p>
              </div>
              <div className="rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-4">
                <h4 className="font-bold text-[#F0C168]">3. Nutraceuticals & Organic Superfoods</h4>
                <p className="mt-1">
                  Moringa powders, ashwagandha extracts, turmeric curcumin supplements, millets and cold-pressed botanical oils command premium export pricing.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowDetailedOppModal(false)}
                className="rounded-lg border border-white/20 px-4 py-2 text-[16px] text-white hover:bg-white/10"
              >
                Close
              </button>
              <Link
                to="/trade-intelligence"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#F0C168] to-[#D69A2B] px-5 py-2 text-[16px] font-bold text-[#07111B]"
              >
                Explore Trade Intelligence
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
