import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
} from "lucide-react";

import chemicalMapImg from "../../../../assets/homebg/chemical-map.png";
import industryChemicalImg from "../../../../assets/factory-tours/industry-chemicals-plastics.jpg";
import globalTradeMapImg from "../../../../assets/homebg/global-trade-map.png";

// Sector items for Chemicals Value Chain
const chemicalSectors = [
  {
    name: "Base Chemicals",
    slug: "base-chemicals",
    icon: FlaskConical,
    desc: "Ethylene, Propylene, Benzene, Methanol & bulk petrochemical building blocks.",
  },
  {
    name: "Specialty Chemicals",
    slug: "specialty-chemicals",
    icon: Beaker,
    desc: "Active ingredients, additives, custom synthesis & high-margin formulations.",
  },
  {
    name: "Agro-chemicals",
    slug: "agro-chemicals",
    icon: Droplets,
    desc: "Technical-grade pesticides, fungicides, herbicides & crop protection.",
  },
  {
    name: "Dyes & Pigments",
    slug: "dyes-pigments",
    icon: Sparkles,
    desc: "Reactive dyes, disperse colorants, organic & inorganic pigments for textiles & inks.",
  },
  {
    name: "Petro-chemicals",
    slug: "petro-chemicals",
    icon: Factory,
    desc: "Polymers, synthetic rubbers, aromatics, solvents & industrial intermediates.",
  },
  {
    name: "Polymer & Plastics",
    slug: "polymer-plastics",
    icon: Boxes,
    desc: "Polyethylene (PE), Polypropylene (PP), PVC, PET & engineering plastics.",
  },
  {
    name: "Performance Chemicals",
    slug: "performance-chemicals",
    icon: Award,
    desc: "Coating additives, specialty surfactants, biocides & flame retardants.",
  },
  {
    name: "Industrial Chemicals",
    slug: "industrial-chemicals",
    icon: Package,
    desc: "Caustic soda, soda ash, chlorine, sulfuric acid, ammonia & industrial salts.",
  },
  {
    name: "Fertilizers & Crop Nutrition",
    slug: "fertilizers-crop-nutrition",
    icon: Layers,
    desc: "Urea, DAP, NPK formulations, micronutrients & bio-stimulants for agriculture.",
  },
  {
    name: "Construction Chemicals",
    slug: "construction-chemicals",
    icon: HardHat,
    desc: "Concrete admixtures, waterproofing compounds, sealants & structural adhesives.",
  },
  {
    name: "Water Treatment Chemicals",
    slug: "water-treatment-chemicals",
    icon: Droplets,
    desc: "Coagulants, flocculants, scale inhibitors, biocides & reverse osmosis chemicals.",
  },
  {
    name: "Textile & Leather Chemicals",
    slug: "textile-leather-chemicals",
    icon: Layers,
    desc: "Pre-treatment auxiliaries, tanning agents, finishing chemicals & softening agents.",
  },
  {
    name: "Oilfield & Mining Chemicals",
    slug: "oilfield-mining-chemicals",
    icon: Factory,
    desc: "Drilling fluids, demulsifiers, flotation reagents & corrosion inhibitors.",
  },
  {
    name: "Electronic & Semiconductor Chemicals",
    slug: "electronic-semiconductor-chemicals",
    icon: Cpu,
    desc: "Ultra-high-purity acids, solvents, photoresists & chemical mechanical polishing slurries.",
  },
  {
    name: "Rubber Chemicals",
    slug: "rubber-chemicals",
    icon: Boxes,
    desc: "Accelerators, anti-degradants, vulcanizing agents & processing aids for tires.",
  },
  {
    name: "Pulp & Paper Chemicals",
    slug: "pulp-paper-chemicals",
    icon: FileText,
    desc: "Bleaching agents, wet-strength resins, sizing agents & de-inking formulations.",
  },
];

// Key Manufacturing Clusters in India
const manufacturingClusters = [
  {
    state: "Gujarat",
    hub: "Petrochemicals, bulk chemicals & specialty clusters (Dahej, Ankleshwar, Vapi)",
    share: "35% of Indian chemical production",
  },
  {
    state: "Maharashtra",
    hub: "Specialty, agro & performance chemicals (Tarapur, Roha, Navi Mumbai, Taloja)",
    share: "22% of Indian output",
  },
  {
    state: "Tamil Nadu",
    hub: "Organic & inorganic chemicals, port-linked processing (Cuddalore, Manali, Tuticorin)",
    share: "11% of Indian chemical trade",
  },
  {
    state: "Andhra Pradesh",
    hub: "Pharma intermediates, polymers & bulk drugs (Visakhapatnam PCPIR, Kakinada)",
    share: "10% of national pharma intermediates",
  },
  {
    state: "Odisha",
    hub: "Basic chemicals, fertilizers, plastics & PCPIR hub (Paradeep, Jagatsinghpur)",
    share: "Emerging East Coast export gateway",
  },
];

// Export Opportunities Table Data
const exportOpportunities = [
  { segment: "Specialty Chemicals", demand: "High", opportunity: "Growing", statusColor: "text-emerald-400" },
  { segment: "Performance Chemicals", demand: "High", opportunity: "High-Value", statusColor: "text-[#F0C168]" },
  { segment: "Agro Chemicals", demand: "Moderate-High", opportunity: "Strong", statusColor: "text-emerald-400" },
  { segment: "Polymers & Plastics", demand: "High", opportunity: "Long-term", statusColor: "text-sky-400" },
];

export default function ChemicalsMarketAnalysis() {
  const navigate = useNavigate();
  const [selectedSector, setSelectedSector] = useState(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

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
          <span className="font-semibold text-[#F0C168]">Chemicals</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1650px] px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* ================= HERO SECTION ================= */}
        <div className="relative overflow-hidden rounded-[14px] border border-[#D69A2B]/60 bg-gradient-to-r from-[#031326] via-[#051C36] to-[#04152A] p-6 shadow-[0_12px_45px_rgba(0,0,0,0.45)] sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              {/* Heading Badge */}
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#D69A2B]/40 bg-[#D69A2B]/10 px-3 py-1.5 text-[#F0C168]">
                <FlaskConical size={22} className="text-[#F0C168]" />
                <span className="font-serif text-[26px] sm:text-[32px] font-bold tracking-wider uppercase text-white">
                  CHEMICALS
                </span>
              </div>

              <h1 className="mt-2 text-[18px] sm:text-[20px] font-semibold text-[#F0C168]">
                India&apos;s Chemical Strength. A Global Supply Advantage.
              </h1>

              <p className="mt-3 text-[16px] leading-relaxed text-[#CBD5E1]">
                A diverse, cost-competitive and innovation-driven chemical industry, offering
                bulk chemicals, specialty chemicals, intermediates and high-value derivatives
                for global markets.
              </p>

              {/* 4 Feature Badges */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { title: "Diverse Product Base", icon: Layers },
                  { title: "Cost Competitive", icon: TrendingUp },
                  { title: "Quality Assured", icon: ShieldCheck },
                  { title: "Ready for Global Markets", icon: Globe2 },
                ].map(({ title, icon: Icon }) => (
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

            {/* Industrial Plant / Laboratory Visual */}
            <div className="relative overflow-hidden rounded-xl border border-[#D69A2B]/40 shadow-2xl">
              <img
                src={industryChemicalImg}
                alt="Chemical Manufacturing Industry"
                className="h-[260px] w-full object-cover object-center sm:h-[300px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020B16] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg border border-[#D69A2B]/40 bg-[#04152A]/90 px-4 py-2 backdrop-blur">
                <span className="text-[16px] font-semibold text-[#F0C168]">
                  World-Class Refineries & Chemical Complexes
                </span>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[16px] font-medium text-emerald-300">
                  Global Hub
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= CHEMICALS AT A GLANCE (KPI BAR) ================= */}
        <div className="flex flex-col overflow-hidden rounded-[12px] border border-[#D69A2B]/50 bg-[#041527] shadow-[0_8px_30px_rgba(0,0,0,0.35)] xl:flex-row">
          {/* Gold Header Ribbon */}
          <div className="flex shrink-0 items-center justify-center bg-gradient-to-r from-[#D69A2B] to-[#B3791B] px-6 py-4 text-[#07111B] xl:w-[220px]">
            <div className="text-center">
              <span className="block font-serif text-[18px] font-bold tracking-wider uppercase leading-tight">
                CHEMICALS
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
                value: "US$ 304 Bn",
                label: "India Market Size (2024)",
                icon: BarChart3,
              },
              {
                value: "US$ 4.8 Tn",
                label: "Global Market Size (2024)",
                icon: Globe2,
              },
              {
                value: "7.1%",
                label: "India CAGR (2024–2030)",
                icon: TrendingUp,
              },
              {
                value: "US$ 31.2 Bn",
                label: "India Exports (2023–24)",
                icon: Ship,
              },
              {
                value: "US$ 68.4 Bn",
                label: "India Imports (2023–24)",
                icon: Package,
              },
              {
                value: "6th",
                label: "Global Rank (Chemicals)",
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
          {/* Card 1: Industry Overview (3 Cols) */}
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
                  src={industryChemicalImg}
                  alt="Chemical Plant Landscape"
                  className="h-32 w-full object-cover"
                />
              </div>

              <p className="mt-4 text-[16px] leading-relaxed text-[#CBD5E1]">
                India&apos;s chemicals industry is one of the largest and fastest-growing, with a
                strong base in basic, specialty and performance chemicals, serving key sectors
                such as pharmaceuticals, agriculture, textiles, automotive and construction.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => setShowVideoModal(true)}
                className="inline-flex items-center gap-2 rounded-md border border-[#D69A2B]/50 bg-[#061C33] px-3.5 py-2 text-[16px] font-semibold text-[#F0C168] transition hover:border-[#F0C168]"
              >
                <Play size={14} fill="currentColor" />
                Watch Overview
              </button>

              <button
                type="button"
                onClick={() => setShowDetailsModal(true)}
                className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#F0C168] hover:underline"
              >
                Read More <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Card 2: Market Snapshot & India Growth Chart (5 Cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-5">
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
              {/* Snapshot Metrics */}
              <div className="space-y-2.5 rounded-lg border border-[#D69A2B]/20 bg-[#020D1A] p-3.5">
                {[
                  { label: "Market Size (India)", val: "US$ 304 Bn" },
                  { label: "Global Market Size", val: "US$ 4.8 Tn" },
                  { label: "Export Value", val: "US$ 31.2 Bn" },
                  { label: "Import Value", val: "US$ 68.4 Bn" },
                  { label: "CAGR (India)", val: "7.1% (2024–2030)" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-2 border-b border-white/5 pb-1.5 last:border-0 last:pb-0">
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

              {/* Bar Chart: India Chemical Market Growth */}
              <div className="flex flex-col justify-between rounded-lg border border-[#D69A2B]/20 bg-[#020D1A] p-3.5 text-center">
                <div className="flex items-center justify-between text-[16px] font-semibold text-[#F0C168]">
                  <span>India Chemical Market Growth</span>
                  <TrendingUp size={16} />
                </div>

                <div className="mt-6 flex h-36 items-end justify-between gap-3 px-2 pb-2">
                  {[
                    { year: "2022", value: "261 Bn", height: "55%" },
                    { year: "2023", value: "281 Bn", height: "65%" },
                    { year: "2024", value: "304 Bn", height: "75%" },
                    { year: "2030 (P)", value: "304+ Bn", height: "95%", highlight: true },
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

          {/* Card 3: Key Takeaways (3 Cols) */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg lg:col-span-3">
            <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
              <Award size={20} className="text-[#F0C168]" />
              <h2 className="font-serif text-[18px] font-bold uppercase text-white">
                KEY TAKEAWAYS
              </h2>
            </div>

            <ul className="mt-4 space-y-3.5">
              {[
                "Large and diversified manufacturing base across basic and specialty chemical segments.",
                "Rising global demand for specialty chemicals with strong competitive manufacturing edge.",
                "Strong export growth and new capacities under development across chemical clusters.",
                "Attractive investment opportunities backed by PLI schemes and Make in India initiatives.",
              ].map((takeaway, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-[16px] text-[#E2E8F0]">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#F0C168]" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ================= CHEMICALS VALUE CHAIN - OUR SECTORS ================= */}
        <div className="rounded-[14px] border border-[#D69A2B]/50 bg-[#041527] p-6 shadow-xl">
          <div className="flex flex-col justify-between gap-2 border-b border-[#D69A2B]/25 pb-4 md:flex-row md:items-center">
            <div className="flex items-center gap-2.5">
              <FlaskConical size={24} className="text-[#F0C168]" />
              <div>
                <h2 className="font-serif text-[22px] font-bold uppercase text-white sm:text-[24px]">
                  CHEMICALS VALUE CHAIN – OUR SECTORS
                </h2>
              </div>
            </div>
            <p className="text-[16px] text-[#CBD5E1] max-w-2xl">
              A comprehensive portfolio covering the entire chemicals value chain, from basic and
              industrial chemicals to specialty, performance and application-specific segments.
            </p>
          </div>

          {/* 16 Sector Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {chemicalSectors.map((sector) => {
              const Icon = sector.icon;
              return (
                <div
                  key={sector.name}
                  onClick={() => {
                    if (sector.slug === "base-chemicals") {
                      navigate("/market-analyses/chemicals/base-chemicals");
                    } else if (sector.slug) {
                      navigate(`/market-analyses/chemicals/sector/${sector.slug}`);
                    } else {
                      setSelectedSector(sector);
                    }
                  }}
                  className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-[#D69A2B]/30 bg-[#071D34]/70 p-3.5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#F0C168] hover:bg-[#092645] hover:shadow-[0_8px_20px_rgba(214,154,43,0.18)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D69A2B]/40 bg-[#D69A2B]/10 text-[#F0C168] transition group-hover:scale-110 group-hover:bg-[#D69A2B]/20">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-3 text-[16px] font-bold leading-tight text-white group-hover:text-[#F0C168]">
                    {sector.name}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= 4-COLUMN ROW: SUPPLY STRENGTH | MANUFACTURING CLUSTERS | GLOBAL DEMAND | EXPORT OPPORTUNITIES ================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          {/* Box 1: India's Supply Strength */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <ShieldCheck size={20} className="text-[#F0C168]" />
                <h3 className="font-serif text-[18px] font-bold uppercase text-white">
                  INDIA&apos;S SUPPLY STRENGTH
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {[
                  "Large & integrated manufacturing base",
                  "Wide product portfolio (bulk to specialty)",
                  "Cost competitiveness & scale",
                  "Strong R&D and process capabilities",
                  "Reliable supply chain & port connectivity",
                  "Government support (PLI, Make in India)",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[16px] text-[#E2E8F0]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Box 2: Key Manufacturing Clusters */}
          <div className="rounded-[12px] border border-[#D69A2B]/40 bg-[#041527] p-5 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#D69A2B]/25 pb-3">
                <MapPin size={20} className="text-[#F0C168]" />
                <div>
                  <h3 className="font-serif text-[18px] font-bold uppercase text-white">
                    KEY MANUFACTURING CLUSTERS
                  </h3>
                  <span className="text-[16px] text-[#A6B2BE]">Major chemical hubs across India</span>
                </div>
              </div>

              {/* Cluster items with location dots */}
              <div className="mt-4 space-y-2.5">
                {manufacturingClusters.map((cluster) => (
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
                  { region: "Europe", pct: "28%" },
                  { region: "North America", pct: "20%" },
                  { region: "Southeast Asia", pct: "18%" },
                  { region: "Middle East", pct: "11%" },
                  { region: "Africa", pct: "10%" },
                  { region: "Others", pct: "13%" },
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
                  <span className="text-[16px] text-[#A6B2BE]">High-potential chemical segments</span>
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
              onClick={() => setShowDetailsModal(true)}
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
                Global trade trends, demand drivers and market opportunities for chemicals.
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
                  { label: "Global Trade (2024)", val: "US$ 4.8 Tn" },
                  { label: "Global Exports", val: "US$ 2.5 Tn" },
                  { label: "Global Imports", val: "US$ 2.3 Tn" },
                  { label: "Trade Growth (CAGR)", val: "6.5% (2024–2030)" },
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
                  "Growing demand from pharmaceuticals, agriculture and personal care.",
                  "Expansion in construction, automotive and electronics industries.",
                  "Rising need for sustainable and green chemicals.",
                  "Shift towards high-performance and specialty chemicals.",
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
                  "Specialty & high-value chemical exports to Western markets.",
                  "Supply diversification for global buyers (China+1 strategy).",
                  "Growing demand in Europe, North America and Southeast Asia.",
                  "Opportunities in green, bio-based & sustainable chemicals.",
                  "Long-term contracts and strategic sourcing partnerships.",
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

        {/* ================= BOTTOM BAR: EXPLORE GLOBAL BUYERS FOR CHEMICALS ================= */}
        <div className="flex flex-col items-center justify-between gap-5 rounded-[14px] border border-[#D69A2B]/60 bg-gradient-to-r from-[#031326] via-[#061D36] to-[#031326] p-6 shadow-2xl lg:flex-row">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#D69A2B] bg-[#D69A2B]/20 text-[#F0C168]">
              <FlaskConical size={30} />
            </span>
            <div>
              <h3 className="font-serif text-[20px] font-bold uppercase text-white sm:text-[22px]">
                EXPLORE GLOBAL BUYERS FOR CHEMICALS
              </h3>
              <p className="text-[16px] text-[#CBD5E1]">
                Connect with verified international buyers, importers and distributors looking to source chemicals from India.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/trade-intelligence"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D69A2B] bg-gradient-to-r from-[#F0C168] via-[#D69A2B] to-[#C28520] px-6 py-3.5 text-[16px] font-bold text-[#07111B] shadow-[0_8px_24px_rgba(214,154,43,0.3)] transition hover:-translate-y-0.5 hover:brightness-105"
            >
              Explore Global Buyers
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/create-account"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D69A2B]/60 bg-[#071E36] px-5 py-3.5 text-[16px] font-semibold text-[#F4F5F6] transition hover:border-[#F0C168] hover:bg-[#0B2542]"
            >
              View Buyer Requirements (RFQs)
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* ================= MODAL: SECTOR DETAILS ================= */}
      {selectedSector && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[560px] rounded-2xl border border-[#D69A2B]/60 bg-[#05172C] p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D69A2B]/20 text-[#F0C168]">
                  <FlaskConical size={26} />
                </span>
                <div>
                  <span className="text-[16px] text-[#F0C168] uppercase font-semibold">
                    Value Chain Segment
                  </span>
                  <h3 className="font-serif text-[22px] font-bold text-white">
                    {selectedSector.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSector(null)}
                className="rounded-lg border border-white/10 p-2 text-white hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-4 text-[16px] leading-relaxed text-[#E2E8F0]">
              {selectedSector.desc}
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-[#020D1A] p-4">
              <h4 className="text-[16px] font-bold text-[#F0C168]">Key Indian Capabilities</h4>
              <ul className="mt-2 space-y-2 text-[16px] text-[#CBD5E1]">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-emerald-400" /> Compliant with REACH, FDA & international standards
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-emerald-400" /> Established multi-port export logistics via Gujarat & Maharashtra
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-emerald-400" /> Competitive pricing with backward-integrated feedstock
                </li>
              </ul>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedSector(null)}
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

      {/* ================= MODAL: VIDEO / OVERVIEW ================= */}
      {showVideoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[620px] rounded-2xl border border-[#D69A2B]/60 bg-[#05172C] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-serif text-[20px] font-bold text-white">
                India Chemical Industry Overview
              </h3>
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                className="rounded-lg border border-white/10 p-2 text-white hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-4 aspect-video overflow-hidden rounded-xl border border-white/10 bg-black flex items-center justify-center">
              <div className="p-6 text-center">
                <Play size={44} className="mx-auto text-[#F0C168] mb-3" />
                <p className="text-[16px] font-semibold text-white">
                  Industrial Documentary: India&apos;s Petrochemical & Specialty Revolution
                </p>
                <p className="mt-2 text-[16px] text-[#A6B2BE]">
                  Comprehensive analysis on port clusters, feedstock infrastructure, and global export pipelines.
                </p>
              </div>
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                className="rounded-lg border border-white/20 px-4 py-2 text-[16px] text-white hover:bg-white/10"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: DETAILED OPPORTUNITIES ================= */}
      {showDetailsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-[720px] overflow-y-auto rounded-2xl border border-[#D69A2B]/60 bg-[#05172C] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-serif text-[22px] font-bold text-white">
                Detailed Export & Investment Opportunities
              </h3>
              <button
                type="button"
                onClick={() => setShowDetailsModal(false)}
                className="rounded-lg border border-white/10 p-2 text-white hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-4 space-y-4 text-[16px] text-[#CBD5E1]">
              <div className="rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-4">
                <h4 className="font-bold text-[#F0C168]">1. Specialty & Performance Chemicals</h4>
                <p className="mt-1">
                  Demand across agrochemicals, pharmaceutical synthesis, cosmetics and electronic chemicals is growing at 10%+ CAGR globally. Indian manufacturers offer custom synthesis and toll manufacturing with high purity.
                </p>
              </div>
              <div className="rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-4">
                <h4 className="font-bold text-[#F0C168]">2. Green & Bio-based Chemistry</h4>
                <p className="mt-1">
                  With stringent European and US sustainability requirements, bio-based solvents, bio-surfactants, and enzymatic processes present massive export expansion potential.
                </p>
              </div>
              <div className="rounded-lg border border-[#D69A2B]/30 bg-[#020D1A] p-4">
                <h4 className="font-bold text-[#F0C168]">3. Polymer Processing & Technical Polymers</h4>
                <p className="mt-1">
                  Engineering plastics and composite materials for automotive and aerospace components are witnessing heavy capital investment with attractive PLI scheme benefits.
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowDetailsModal(false)}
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
