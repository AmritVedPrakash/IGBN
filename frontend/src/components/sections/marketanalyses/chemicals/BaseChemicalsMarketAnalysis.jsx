import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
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
  ExternalLink,
  ChevronRight,
  PieChart,
  Ship,
  Boxes,
  Factory,
  Beaker,
  Droplets,
  HardHat,
  Cpu,
  Compass,
  Building2,
  FileText,
  Search,
  Check,
  X,
  Coins,
  Shirt,
  Pill,
  Sprout,
  ShoppingCart,
  Scale,
} from "lucide-react";

import industryChemicalImg from "../../../../assets/factory-tours/industry-chemicals-plastics.jpg";
import globalTradeMapImg from "../../../../assets/homebg/global-trade-map.png";

// Sector Data Object designed to support API integration for any sector in future
const sectorData = {
  "base-chemicals": {
    name: "Base Chemicals",
    tagline: "Core Chemicals for Multiple Industries.",
    description:
      "Basic or base chemicals are the building blocks of the chemical industry, used to produce a wide range of downstream products across pharmaceuticals, plastics, textiles, agriculture, construction and more.",
    badges: [
      { title: "Large Production Base", icon: Factory },
      { title: "Cost Competitive", icon: Coins },
      { title: "Diverse Applications", icon: Layers },
      { title: "Global Market Access", icon: Globe2 },
    ],
    kpis: [
      { value: "US$ 98.4 Bn", label: "India Market Size (2024)", icon: BarChart3 },
      { value: "US$ 1.22 Tn", label: "Global Market Size (2024)", icon: Globe2 },
      { value: "6.8%", label: "Global CAGR (2024–2030)", icon: TrendingUp },
      { value: "US$ 18.7 Bn", label: "India Exports (2023–24)", icon: Ship },
      { value: "US$ 25.4 Bn", label: "India Imports (2023–24)", icon: Package },
      { value: "US$ 6.7 Bn", label: "Import Opportunity", icon: Scale, highlight: true },
    ],
    whatIsText:
      "Large-volume, fundamental chemicals derived from crude oil, natural gas, minerals and other feedstocks, serving as essential inputs for a wide range of industries.",
    applications: [
      { name: "Plastics & Polymers", icon: Boxes },
      { name: "Textiles & Dyes", icon: Shirt },
      { name: "Pharma & Healthcare", icon: Pill },
      { name: "Agrochemicals & Fertilizers", icon: Sprout },
      { name: "Construction & Infrastructure", icon: Building2 },
      { name: "Consumer Products", icon: ShoppingCart },
    ],
    majorProducts: [
      { name: "Ammonia", formula: "NH3", type: "Inorganic" },
      { name: "Methanol", formula: "CH3OH", type: "Alcohol / Petro" },
      { name: "Caustic Soda", formula: "NaOH", type: "Chlor-Alkali" },
      { name: "Soda Ash", formula: "Na2CO3", type: "Inorganic Salt" },
      { name: "Chlorine", formula: "Cl2", type: "Chlor-Alkali" },
      { name: "Hydrochloric Acid", formula: "HCl", type: "Mineral Acid" },
      { name: "Sulphuric Acid", formula: "H2SO4", type: "Mineral Acid" },
      { name: "Nitric Acid", formula: "HNO3", type: "Mineral Acid" },
      { name: "Phosphoric Acid", formula: "H3PO4", type: "Phosphate" },
      { name: "Hydrogen Peroxide", formula: "H2O2", type: "Oxidizing Agent" },
      { name: "Benzene", formula: "C6H6", type: "Aromatic" },
      { name: "Toluene", formula: "C7H8", type: "Aromatic" },
      { name: "Xylene", formula: "Mixed", type: "Aromatic" },
      { name: "Ethylene", formula: "C2H4", type: "Olefin" },
      { name: "Propylene", formula: "C3H6", type: "Olefin" },
    ],
    tradeTrends: [
      { year: "2020", exports: "12.5", imports: "18.1" },
      { year: "2021", exports: "14.2", imports: "20.4" },
      { year: "2022", exports: "16.6", imports: "22.7" },
      { year: "2023", exports: "17.6", imports: "24.1" },
      { year: "2024", exports: "18.7", imports: "25.4" },
    ],
    exportGrowth: "+8.4%",
    importGrowth: "+7.2%",
    globalOutlook: [
      "Global market size: US$ 1.22 Tn (2024)",
      "Growth (CAGR): 6.8% (2024–2030)",
      "Rising demand from emerging economies",
      "Higher consumption in Asia-Pacific",
      "Strong demand from plastics, pharma, construction and agriculture sectors",
    ],
    strengths: [
      "Established manufacturing capacity",
      "Cost-competitive production",
      "Export to 140+ countries",
      "Feedstock availability & port proximity",
      "Policy support (PLI, PCPIR, etc.)",
      "Scope to increase value-added chemicals",
    ],
    keyImports: [
      { name: "Methanol", value: "2.8" },
      { name: "Propylene", value: "2.1" },
      { name: "Benzene", value: "1.6" },
      { name: "Toluene", value: "1.2" },
      { name: "Xylene", value: "1.1" },
    ],
    expansionOpportunities: [
      "Increase production of high-demand chemicals",
      "Develop downstream and specialty chemicals",
      "Expand exports to Africa, Latin America & CIS",
      "Attract global investments and technology",
      "Explore green and low-carbon chemical production",
      "Strengthen India's role in global supply chains",
    ],
  },
};

export default function BaseChemicalsMarketAnalysis() {
  const { sectorSlug } = useParams();
  const currentKey = sectorSlug && sectorData[sectorSlug] ? sectorSlug : "base-chemicals";
  const data = sectorData[currentKey] || sectorData["base-chemicals"];

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showHsCodesModal, setShowHsCodesModal] = useState(false);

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
          <Link to="/market-analyses/chemicals" className="text-[#A6B2BE] transition hover:text-[#D69A2B]">
            Chemicals
          </Link>
          <ChevronRight size={16} />
          <span className="font-semibold text-[#F0C168]">{data.name}</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1650px] px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* ================= HERO SECTION ================= */}
        <div className="relative overflow-hidden rounded-[14px] border border-[#D69A2B]/60 bg-gradient-to-r from-[#031326] via-[#051C36] to-[#04152A] p-6 shadow-[0_12px_45px_rgba(0,0,0,0.45)] sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              {/* Heading Badge */}
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#D69A2B]/40 bg-[#D69A2B]/10 px-3 py-1.5 text-[#F0C168]">
                <FlaskConical size={24} className="text-[#F0C168]" />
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

              {/* 4 Feature Badges */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {data.badges.map(({ title, icon: Icon }) => (
                  <div
                    key={title}
                    className="flex items-center gap-2.5 rounded-lg border border-[#D69A2B]/30 bg-[#071D34]/80 px-3 py-2.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#D69A2B]/20 text-[#F0C168]">
                      <Icon size={18} />
                    </span>
                    <span className="text-[16px] font-medium leading-snug text-white">
                      {title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Industrial Petrochemical Refinery Visual */}
            <div className="relative overflow-hidden rounded-xl border border-[#D69A2B]/40 shadow-2xl">
              <img
                src={industryChemicalImg}
                alt="Base Chemicals Manufacturing Complex"
                className="h-[260px] w-full object-cover object-center sm:h-[300px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020B16] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg border border-[#D69A2B]/40 bg-[#04152A]/90 px-4 py-2 backdrop-blur">
                <span className="text-[16px] font-semibold text-[#F0C168]">
                  Petrochemical Cracker & Bulk Chemical Units
                </span>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[16px] font-medium text-emerald-300">
                  Core Feedstocks
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BASE CHEMICALS AT A GLANCE (KPI BAR) ================= */}
        <div className="flex flex-col overflow-hidden rounded-[12px] border border-[#D69A2B]/50 bg-[#041527] shadow-[0_8px_30px_rgba(0,0,0,0.35)] xl:flex-row">
          {/* Gold Header Ribbon */}
          <div className="flex shrink-0 items-center justify-center bg-gradient-to-r from-[#D69A2B] to-[#B3791B] px-6 py-4 text-[#07111B] xl:w-[230px]">
            <div className="text-center">
              <span className="block font-serif text-[18px] font-bold tracking-wider uppercase leading-tight">
                {data.name}
              </span>
              <span className="block text-[16px] font-extrabold uppercase tracking-wide">
                AT A GLANCE
              </span>
            </div>
          </div>

          {/* 6 KPI Cards Grid */}
          <div className="grid flex-1 grid-cols-2 divide-y divide-[#D69A2B]/20 sm:grid-cols-3 sm:divide-y-0 sm:divide-x xl:grid-cols-6">
            {data.kpis.map((kpi) => {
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

        {/* ================= ROW 1: WHAT ARE BASE CHEMICALS? & KEY APPLICATIONS ================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Box: What Are Base Chemicals? (5 cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Beaker size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  WHAT ARE {data.name}?
                </h2>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="flex h-24 w-28 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-gradient-to-br from-sky-950/80 to-[#04152A] shadow-[0_0_20px_rgba(56,189,248,0.2)]">
                  <FlaskConical size={48} className="text-sky-400" />
                </div>
                <p className="text-[16px] leading-relaxed text-[#CBD5E1]">
                  {data.whatIsText}
                </p>
              </div>
            </div>
          </div>

          {/* Right Box: Key Applications (7 cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Layers size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  KEY APPLICATIONS
                </h2>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
                {data.applications.map(({ name, icon: Icon }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center justify-center rounded-xl border border-[#D69A2B]/30 bg-[#020D1A] p-3 text-center transition hover:border-[#F0C168] hover:bg-[#071D34]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#D69A2B]/15 text-[#F0C168]">
                      <Icon size={22} />
                    </span>
                    <span className="mt-2 text-[16px] font-semibold leading-tight text-white">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================= ROW 2: MAJOR BASE CHEMICALS | TRADE TRENDS | GLOBAL MARKET OUTLOOK ================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Major Base Chemicals (Product Scope) (5 cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Boxes size={20} className="text-[#F0C168]" />
                <div>
                  <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                    MAJOR BASE CHEMICALS (PRODUCT SCOPE)
                  </h2>
                  <p className="text-[16px] text-[#A6B2BE]">
                    Key base chemicals, their uses and market potential.
                  </p>
                </div>
              </div>

              {/* 15 Products Grid (3 rows x 5 cols on lg) */}
              <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                {data.majorProducts.map((prod) => (
                  <button
                    type="button"
                    key={prod.name}
                    onClick={() => setSelectedProduct(prod)}
                    className="group flex flex-col items-center justify-center rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-2.5 text-center transition hover:border-[#F0C168] hover:bg-[#071D34]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D69A2B]/10 text-[#F0C168] group-hover:scale-110 transition">
                      <FlaskConical size={18} />
                    </span>
                    <span className="mt-1.5 text-[16px] font-bold text-white group-hover:text-[#F0C168] leading-tight">
                      {prod.name}
                    </span>
                    <span className="text-[16px] text-[#CBD5E1] font-mono leading-tight">
                      ({prod.formula})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowHsCodesModal(true)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D69A2B]/60 bg-[#071E36] py-2.5 text-[16px] font-semibold text-[#F0C168] transition hover:border-[#F0C168] hover:bg-[#0B2542]"
            >
              View Complete Chemical List & HS Codes
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Card 2: Trade Trends (Dual Bar Chart) (4 cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#D69A2B]/25 pb-3">
                <div className="flex items-center gap-2">
                  <BarChart3 size={20} className="text-[#F0C168]" />
                  <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                    TRADE TRENDS
                  </h2>
                </div>
                <span className="text-[16px] text-[#A6B2BE]">(US$ Billion)</span>
              </div>

              {/* Legend */}
              <div className="mt-3 flex items-center justify-center gap-6 text-[16px]">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-[#D69A2B]" />
                  <span className="text-white">India Exports</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-sky-500" />
                  <span className="text-white">India Imports</span>
                </div>
              </div>

              {/* Dual Bar Chart */}
              <div className="mt-6 flex h-48 items-end justify-between gap-3 rounded-lg border border-white/5 bg-[#020D1A] p-3">
                {data.tradeTrends.map((bar) => {
                  const exportH = `${(parseFloat(bar.exports) / 28) * 100}%`;
                  const importH = `${(parseFloat(bar.imports) / 28) * 100}%`;

                  return (
                    <div key={bar.year} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
                      <div className="flex items-end gap-1.5 h-36">
                        {/* Export Bar */}
                        <div className="flex flex-col items-center">
                          <span className="text-[16px] font-bold text-[#F0C168]">
                            {bar.exports}
                          </span>
                          <div
                            style={{ height: exportH }}
                            className="w-4 rounded-t bg-gradient-to-t from-[#B3791B] to-[#F0C168]"
                          />
                        </div>
                        {/* Import Bar */}
                        <div className="flex flex-col items-center">
                          <span className="text-[16px] font-bold text-sky-400">
                            {bar.imports}
                          </span>
                          <div
                            style={{ height: importH }}
                            className="w-4 rounded-t bg-gradient-to-t from-sky-600 to-sky-400"
                          />
                        </div>
                      </div>
                      <span className="text-[16px] font-semibold text-[#CBD5E1] pt-1 border-t border-white/10 w-full text-center">
                        {bar.year}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Growth Stat Cards */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-[#F0C168]">
                  <TrendingUp size={18} />
                  <span className="text-[20px] font-bold text-[#F0C168]">{data.exportGrowth}</span>
                </div>
                <span className="text-[16px] text-[#CBD5E1]">India Export Growth (2020–24)</span>
              </div>
              <div className="rounded-lg border border-sky-500/30 bg-[#020D1A] p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-sky-400">
                  <TrendingUp size={18} />
                  <span className="text-[20px] font-bold text-sky-400">{data.importGrowth}</span>
                </div>
                <span className="text-[16px] text-[#CBD5E1]">India Import Growth (2020–24)</span>
              </div>
            </div>
          </div>

          {/* Card 3: Global Market Outlook (3 cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Globe2 size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  GLOBAL MARKET OUTLOOK
                </h2>
              </div>

              <div className="mt-4 overflow-hidden rounded-lg border border-white/10">
                <img
                  src={globalTradeMapImg}
                  alt="Global Chemical Network"
                  className="h-28 w-full object-cover"
                />
              </div>

              <ul className="mt-4 space-y-3">
                {data.globalOutlook.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ================= ROW 3: INDIA'S STRENGTH | GLOBAL SOURCING TO INDIA | EXPANSION OPPORTUNITIES ================= */}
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

              <ul className="mt-4 space-y-3">
                {data.strengths.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Box 2: Global Sourcing Opportunity (To India) (4 cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <Ship size={20} className="text-[#F0C168]" />
                <div>
                  <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                    GLOBAL SOURCING OPPORTUNITY (TO INDIA)
                  </h2>
                </div>
              </div>
              <p className="mt-2 text-[16px] text-[#A6B2BE]">
                High-demand base chemicals and intermediates that India imports, with sourcing opportunities from global suppliers.
              </p>

              <div className="mt-4 overflow-hidden rounded-lg border border-white/10">
                <table className="w-full text-left text-[16px]">
                  <thead className="bg-[#020D1A] text-[#F0C168] border-b border-white/10">
                    <tr>
                      <th className="p-2.5 font-semibold">Key Imports</th>
                      <th className="p-2.5 font-semibold text-right">Import Value (US$ Bn)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 bg-[#031326]">
                    {data.keyImports.map((imp) => (
                      <tr key={imp.name} className="hover:bg-white/5">
                        <td className="p-2.5 text-white font-medium flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-[#F0C168]" />
                          {imp.name}
                        </td>
                        <td className="p-2.5 text-[#F0C168] font-bold text-right">
                          {imp.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Box 3: Expansion Opportunities (4 cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <TrendingUp size={20} className="text-[#F0C168]" />
                <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                  EXPANSION OPPORTUNITIES
                </h2>
              </div>

              <ul className="mt-4 space-y-3">
                {data.expansionOpportunities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR: EXPLORE GLOBAL BUYERS FOR BASE CHEMICALS ================= */}
        <div className="flex flex-col items-center justify-between gap-5 rounded-[14px] border border-[#D69A2B]/60 bg-gradient-to-r from-[#031326] via-[#061D36] to-[#031326] p-6 shadow-2xl lg:flex-row">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#D69A2B] bg-[#D69A2B]/20 text-[#F0C168]">
              <FlaskConical size={30} />
            </span>
            <div>
              <h3 className="font-serif text-[20px] font-bold uppercase text-white sm:text-[22px]">
                EXPLORE GLOBAL BUYERS FOR {data.name}
              </h3>
              <p className="text-[16px] text-[#CBD5E1]">
                Connect with international importers, distributors and industrial buyers seeking reliable suppliers of base chemicals from India.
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
            </Link>

            <Link
              to="/create-account"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D69A2B]/60 bg-[#071E36] px-5 py-3.5 text-[16px] font-semibold text-[#F4F5F6] transition hover:border-[#F0C168] hover:bg-[#0B2542]"
            >
              <FileText size={18} />
              View Buyer Requirements (RFQs)
            </Link>
          </div>
        </div>
      </div>

      {/* ================= MODAL: PRODUCT DETAIL ================= */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[520px] rounded-2xl border border-[#D69A2B]/60 bg-[#05172C] p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D69A2B]/20 text-[#F0C168]">
                  <FlaskConical size={26} />
                </span>
                <div>
                  <span className="text-[16px] text-[#F0C168] uppercase font-semibold">
                    {selectedProduct.type}
                  </span>
                  <h3 className="font-serif text-[22px] font-bold text-white">
                    {selectedProduct.name} ({selectedProduct.formula})
                  </h3>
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

            <div className="mt-4 space-y-3 text-[16px] text-[#CBD5E1]">
              <p>
                Essential industrial feedstock widely manufactured in Indian chemical clusters across Gujarat, Maharashtra and Andhra Pradesh with dedicated port-linked shipping facilities.
              </p>
              <div className="rounded-lg border border-[#D69A2B]/20 bg-[#020D1A] p-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#A6B2BE]">Standard Purity:</span>
                  <span className="font-bold text-white">Commercial & Technical Grade (99.5%+)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A6B2BE]">Packaging:</span>
                  <span className="font-bold text-white">ISO Tanks, Tankers & Drums</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A6B2BE]">Certification:</span>
                  <span className="font-bold text-white">ISO 9001, REACH & GMP Compliant</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="rounded-lg border border-white/20 px-4 py-2 text-[16px] text-white hover:bg-white/10"
              >
                Close
              </button>
              <Link
                to="/trade-intelligence"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#F0C168] to-[#D69A2B] px-5 py-2 text-[16px] font-bold text-[#07111B]"
              >
                Source Suppliers
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: COMPLETE CHEMICAL LIST & HS CODES ================= */}
      {showHsCodesModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-[760px] overflow-y-auto rounded-2xl border border-[#D69A2B]/60 bg-[#05172C] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-serif text-[22px] font-bold text-white">
                Base Chemicals Harmonized System (HS) Codes & Tariff Scope
              </h3>
              <button
                type="button"
                onClick={() => setShowHsCodesModal(false)}
                className="rounded-lg border border-white/10 p-2 text-white hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-lg border border-white/10">
              <table className="w-full text-left text-[16px]">
                <thead className="bg-[#020D1A] text-[#F0C168] border-b border-white/10">
                  <tr>
                    <th className="p-2.5 font-semibold">Chemical Name</th>
                    <th className="p-2.5 font-semibold">Formula</th>
                    <th className="p-2.5 font-semibold">HS Code (ITC-HS)</th>
                    <th className="p-2.5 font-semibold">Primary Downstream</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 bg-[#031326] text-[#CBD5E1]">
                  {[
                    { name: "Ammonia (Anhydrous)", formula: "NH3", hs: "2814 10 00", use: "Fertilizers, Explosives" },
                    { name: "Methanol", formula: "CH3OH", hs: "2905 11 00", use: "Formaldehyde, Acetic Acid, Biodiesel" },
                    { name: "Caustic Soda (Lye / Flakes)", formula: "NaOH", hs: "2815 11 / 12", use: "Textiles, Alumina, Soaps" },
                    { name: "Soda Ash (Light / Dense)", formula: "Na2CO3", hs: "2836 20", use: "Glass, Detergents, Chemicals" },
                    { name: "Chlorine", formula: "Cl2", hs: "2801 10 00", use: "PVC, Water Treatment, Paper" },
                    { name: "Sulphuric Acid", formula: "H2SO4", hs: "2807 00 10", use: "Phosphatic Fertilizers, Batteries" },
                    { name: "Benzene", formula: "C6H6", hs: "2902 20 00", use: "Styrene, Phenol, Nylon Intermediates" },
                    { name: "Ethylene", formula: "C2H4", hs: "2901 21 00", use: "Polyethylene, MEG, EDC" },
                    { name: "Propylene", formula: "C3H6", hs: "2901 22 00", use: "Polypropylene, Propylene Oxide" },
                  ].map((row) => (
                    <tr key={row.name} className="hover:bg-white/5">
                      <td className="p-2.5 text-white font-medium">{row.name}</td>
                      <td className="p-2.5 font-mono text-[#F0C168]">{row.formula}</td>
                      <td className="p-2.5 font-mono text-emerald-400 font-semibold">{row.hs}</td>
                      <td className="p-2.5">{row.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowHsCodesModal(false)}
                className="rounded-lg border border-white/20 px-4 py-2 text-[16px] text-white hover:bg-white/10"
              >
                Close
              </button>
              <Link
                to="/trade-intelligence"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#F0C168] to-[#D69A2B] px-5 py-2 text-[16px] font-bold text-[#07111B]"
              >
                Search Suppliers by HS Code
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
