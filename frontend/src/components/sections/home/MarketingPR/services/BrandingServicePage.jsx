import { PenTool } from "lucide-react";
import brandingImage from "../../../../../assets/marketing-pr/service-branding.jpg";
import MarketingPRServiceLayout from "./MarketingPRServiceLayout";

export default function BrandingServicePage() {
  return (
    <MarketingPRServiceLayout
      title="Branding"
      eyebrow="Brand Identity & Positioning"
      tagline="Build an unforgettable B2B & global brand identity that commands trust."
      description="We craft cohesive brand strategies, memorable visual systems, and clear positioning so Indian manufacturers, exporters, and enterprises stand out in competitive domestic and international markets."
      image={brandingImage}
      icon={PenTool}
      currentHref="/marketing-pr/services/branding"
      highlights={[
        { value: "360°", label: "Visual & Verbal Identity" },
        { value: "Global", label: "Export-Ready Positioning" },
        { value: "Consistent", label: "Multi-Channel Brand Book" },
      ]}
      deliverables={[
        {
          name: "Brand Strategy",
          detail:
            "Deep market positioning, target audience definition, value proposition architecture, and competitive differentiation for your industry.",
        },
        {
          name: "Brand Identity",
          detail:
            "Distinctive brand voice, messaging pillars, color psychology, typography systems, and visual storytelling tailored to global buyers.",
        },
        {
          name: "Logo & Visual Identity",
          detail:
            "Primary and secondary logo marks, icon sets, packaging motifs, trade-show backdrops, and corporate stationery designs.",
        },
        {
          name: "Brand Guidelines",
          detail:
            "Comprehensive brand rulebook covering logo usage, spacing, color codes, tone of voice, and digital/print standards.",
        },
        {
          name: "Rebranding",
          detail:
            "Complete modernization of legacy businesses transitioning into international exports, D2C, or enterprise B2B segments.",
        },
      ]}
      processSteps={[
        {
          title: "Discovery & Brand Audit",
          detail: "We study your products, buyer personas, competitors, and global expansion goals.",
        },
        {
          title: "Positioning & Messaging",
          detail: "Define your core narrative, tagline, and brand promise that resonates with decision-makers.",
        },
        {
          title: "Visual System Design",
          detail: "Craft logos, typography, color palettes, and real-world mockups across web, print, and packaging.",
        },
        {
          title: "Brand Book & Rollout",
          detail: "Deliver production-ready assets and guidelines for seamless adoption across all teams.",
        },
      ]}
      outcomes={[
        "Stronger first impression with international buyers, distributors, and trade partners.",
        "Unified visual identity across website, product catalogs, exhibitions, and social media.",
        "Higher perceived value allowing better pricing power and faster trust-building.",
        "Clear brand guidelines that keep every agency and internal designer aligned.",
      ]}
    />
  );
}
