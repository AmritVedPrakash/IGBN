import { BarChart3 } from "lucide-react";
import performanceMarketingImage from "../../../../../assets/marketing-pr/service-performance-marketing.jpg";
import MarketingPRServiceLayout from "./MarketingPRServiceLayout";

export default function PerformanceMarketingServicePage() {
  return (
    <MarketingPRServiceLayout
      title="Performance Marketing"
      eyebrow="ROI-Driven Paid Acquisition"
      tagline="Generate qualified buyer leads and measurable ROI across global ad networks."
      description="We design, launch, and continuously optimize precision-targeted paid campaigns on Google, LinkedIn, and Meta to capture high-intent RFQs, distributor inquiries, and B2B leads."
      image={performanceMarketingImage}
      icon={BarChart3}
      currentHref="/marketing-pr/services/performance-marketing"
      highlights={[
        { value: "Multi-Ad", label: "Google, LinkedIn & Meta" },
        { value: "ROI-First", label: "Conversion-Tracked Funnels" },
        { value: "Global", label: "Geo-Targeted Buyer Reach" },
      ]}
      deliverables={[
        {
          name: "Google Ads",
          detail:
            "High-intent search, display, and shopping campaigns targeting buyers actively searching for your products and HS categories.",
        },
        {
          name: "LinkedIn Ads",
          detail:
            "Precision account-based targeting by job title, industry, company size, and importing country for B2B decision-makers.",
        },
        {
          name: "Meta Advertising",
          detail:
            "High-converting Facebook and Instagram lead-gen and awareness campaigns with compelling creatives and instant forms.",
        },
        {
          name: "Lead Generation Campaigns",
          detail:
            "Dedicated landing page alignment, conversion pixel tracking, and lead-quality filtering to maximize qualified RFQs.",
        },
        {
          name: "Remarketing",
          detail:
            "Smart retargeting sequences that re-engage website visitors and brochure downloaders until they submit an inquiry.",
        },
      ]}
      processSteps={[
        {
          title: "Funnel & Audience Mapping",
          detail: "Identify target geographies, buyer search intent, and ideal customer segments.",
        },
        {
          title: "Campaign & Creative Build",
          detail: "Write ad copy, design high-CTR visuals, and configure conversion tracking pixels.",
        },
        {
          title: "A/B Testing & Bid Optimization",
          detail: "Monitor CPL, CTR, and ROAS weekly, pausing underperformers and scaling winning ads.",
        },
        {
          title: "Lead Reporting & Attribution",
          detail: "Deliver transparent monthly reports connecting ad spend directly to inquiries and pipeline.",
        },
      ]}
      outcomes={[
        "Predictable flow of qualified domestic and international buyer inquiries.",
        "Lower cost per lead through continuous keyword and audience refinement.",
        "Full visibility into where every rupee or dollar of ad spend performs best.",
        "Faster entry into new export markets without waiting months for organic traction.",
      ]}
    />
  );
}
