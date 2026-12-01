import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FlaskConical,
  Pill,
  Shirt,
  Briefcase,
  Settings,
  Layers,
  Zap,
  Utensils,
  Coffee,
  Wheat,
  Sprout,
  Tractor,
  Package,
  Recycle,
  Home,
  HeartPulse,
  Armchair,
  Grid2X2,
  Sparkles,
  Gem,
  Leaf,
} from "lucide-react";

import chemicalsImg from "../../../assets/homebg/Industry/Chemicals.png";
import pharmaceuticalsImg from "../../../assets/homebg/Industry/Pharmaceuticals.png";
import textilesImg from "../../../assets/homebg/Industry/Textiles.png";
import leatherImg from "../../../assets/homebg/Industry/Leather.png";
import machineryImg from "../../../assets/homebg/Industry/Machinery.png";
import metalsImg from "../../../assets/homebg/Industry/Metals.png";
import electricalImg from "../../../assets/homebg/Industry/Electrical.png";
import foodProcessingImg from "../../../assets/homebg/Industry/FoodProcessing.png";
import coffeeImg from "../../../assets/homebg/Industry/Coffee.png";
import riceImg from "../../../assets/homebg/Industry/Rice.png";
import spicesImg from "../../../assets/homebg/Industry/Spices.png";
import agricultureImg from "../../../assets/homebg/Industry/Agriculture.png";
import packagingImg from "../../../assets/homebg/Industry/Packaging.png";
import plasticsImg from "../../../assets/homebg/Industry/Plastics.png";
import kitchenImg from "../../../assets/homebg/Industry/Kitchen.png";
import medicalImg from "../../../assets/homebg/Industry/Medical.png";
import furnitureImg from "../../../assets/homebg/Industry/Furniture.png";
import ceramicsImg from "../../../assets/homebg/Industry/Ceramics.png";
import beautyImg from "../../../assets/homebg/Industry/Beauty.png";
import jewelleryImg from "../../../assets/homebg/Industry/Jewellery.png";
import renewableImg from "../../../assets/homebg/Industry/Renewable.png";

const industries = [
  {
    name: "Chemicals",
    icon: FlaskConical,
    image: chemicalsImg,
    href: "/market-analyses/chemicals",
  },
  {
    name: "Pharmaceuticals",
    icon: Pill,
    image: pharmaceuticalsImg,
  },
  {
    name: "Textiles & Apparel",
    icon: Shirt,
    image: textilesImg,
  },
  {
    name: "Leather & Leather Products",
    icon: Briefcase,
    image: leatherImg,
  },
  {
    name: "Machinery & Industrial Equipment",
    icon: Settings,
    image: machineryImg,
  },
  {
    name: "Metals & Metal Products",
    icon: Layers,
    image: metalsImg,
  },
  {
    name: "Electrical & Electronics",
    icon: Zap,
    image: electricalImg,
  },
  {
    name: "Food Processing",
    icon: Utensils,
    image: foodProcessingImg,
    href: "/market-analyses/food-processing",
  },
  {
    name: "Coffee",
    icon: Coffee,
    image: coffeeImg,
  },
  {
    name: "Rice & Grains",
    icon: Wheat,
    image: riceImg,
  },
  {
    name: "Spices & Condiments",
    icon: Sprout,
    image: spicesImg,
  },
  {
    name: "Agriculture & Agro Products",
    icon: Tractor,
    image: agricultureImg,
  },
  {
    name: "Packaging",
    icon: Package,
    image: packagingImg,
  },
  {
    name: "Plastics & Rubber Products",
    icon: Recycle,
    image: plasticsImg,
  },
  {
    name: "Home, Kitchen & Housewares",
    icon: Home,
    image: kitchenImg,
  },
  {
    name: "Medical Devices & Healthcare Supplies",
    icon: HeartPulse,
    image: medicalImg,
  },
  {
    name: "Furniture & Wood Products",
    icon: Armchair,
    image: furnitureImg,
  },
  {
    name: "Ceramics, Glass & Building Materials",
    icon: Grid2X2,
    image: ceramicsImg,
  },
  {
    name: "Beauty, Personal Care & Cosmetics",
    icon: Sparkles,
    image: beautyImg,
  },
  {
    name: "Gems, Jewellery & Handicrafts",
    icon: Gem,
    image: jewelleryImg,
  },
  {
    name: "Renewable Energy & Clean Tech",
    icon: Leaf,
    image: renewableImg,
  },
];

export default function ExplorIndustry() {
  const navigate = useNavigate();
  const [activeIndustry, setActiveIndustry] = useState("Chemicals");

  return (
    <section className="w-full bg-[#020D18] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1650px] rounded-[12px] border border-[#725021]/80 bg-[#03111F] px-5 py-6 shadow-[0_10px_35px_rgba(0,0,0,0.30)] sm:px-6 lg:px-7">
        {/* ================= HEADER ================= */}
        <div>
          <h2 className="text-[22px] font-semibold uppercase leading-tight text-[#F4F5F6] sm:text-[24px] lg:text-[27px]">
            Explore By Industry
          </h2>

          <p className="mt-2 text-[16px] font-normal leading-[1.6] text-[#BFC6CD]">
            Select an industry to update the map, insights and market data.
          </p>
        </div>

        {/* ================= 21 INDUSTRY CARDS ================= */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {industries.map((industry) => {
            const Icon = industry.icon;
            const active = activeIndustry === industry.name;

            return (
              <button
                key={industry.name}
                type="button"
                onClick={() => {
                  setActiveIndustry(industry.name);
                  if (industry.href) {
                    navigate(industry.href);
                  }
                }}
                className={`group flex flex-col overflow-hidden rounded-[10px] border text-left transition-all duration-300 ${
                  active
                    ? "border-[#D69A2B] bg-[#06182C] shadow-[0_0_22px_rgba(214,154,43,0.18)]"
                    : "border-[#725021]/70 bg-[#041321] hover:-translate-y-[3px] hover:border-[#D69A2B] hover:bg-[#071A2E]"
                }`}
              >
                {/* Top Image */}
                <div className="relative h-[108px] w-full overflow-hidden border-b border-[#725021]/50 bg-[#020D18]">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041321]/70 via-transparent to-transparent" />
                </div>

                {/* Bottom Icon + Name */}
                <div className="flex flex-1 items-center gap-2.5 px-3 py-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      active
                        ? "border-[#D69A2B] bg-[#D69A2B]/15 text-[#F0C168]"
                        : "border-[#D69A2B]/40 bg-[#071A2E] text-[#D69A2B] group-hover:border-[#F0C168] group-hover:text-[#F0C168]"
                    }`}
                  >
                    <Icon size={19} strokeWidth={1.7} />
                  </span>

                  <p
                    className={`text-[16px] font-semibold leading-snug transition-colors ${
                      active
                        ? "text-[#F0C168]"
                        : "text-[#E2E5E8] group-hover:text-white"
                    }`}
                  >
                    {industry.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
