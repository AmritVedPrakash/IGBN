import { Search } from "lucide-react";
import seoAnalyticsImage from "../../../../../assets/marketing-pr/service-seo-analytics.jpg";
import MarketingPRServiceLayout from "./MarketingPRServiceLayout";

export default function SeoAnalyticsServicePage() {
  return (
    <MarketingPRServiceLayout
      title="SEO & Analytics"
      eyebrow="Organic Visibility & Data"
      tagline="Rank higher where global buyers search and measure every conversion."
      description="We combine technical SEO, international keyword targeting, and conversion analytics so your business captures high-intent organic traffic worldwide without relying solely on ad spend."
      image={seoAnalyticsImage}
      icon={Search}
      currentHref="/marketing-pr/services/seo-analytics"
      highlights={[
        { value: "Global SEO", label: "Multi-Country Rankings" },
        { value: "Technical", label: "Speed & Core Web Vitals" },
        { value: "GA4 + CRO", label: "Actionable Funnel Data" },
      ]}
      deliverables={[
        {
          name: "Website SEO",
          detail:
            "On-page keyword optimization, metadata architecture, internal linking, and product-page SEO for steady organic traffic.",
        },
        {
          name: "International SEO",
          detail:
            "Geo-targeted keyword research, hreflang setup, and region-specific search optimization for US, Europe, Middle East, and APAC buyers.",
        },
        {
          name: "Technical SEO",
          detail:
            "Crawlability fixes, schema markup, XML sitemaps, mobile usability, and page-speed optimization for search engines.",
        },
        {
          name: "Analytics & Reporting",
          detail:
            "GA4, Search Console, and goal-tracking setup delivering clear monthly dashboards on traffic, rankings, and lead sources.",
        },
        {
          name: "Conversion Optimization",
          detail:
            "User-journey analysis, form-friction reduction, and CTA placement improvements to turn more visitors into inquiries.",
        },
      ]}
      processSteps={[
        {
          title: "Technical & Keyword Audit",
          detail: "Benchmark current rankings, site health, competitor gaps, and high-intent buyer terms.",
        },
        {
          title: "On-Page & Technical Fixes",
          detail: "Optimize site structure, speed, schema, and core product/service landing pages.",
        },
        {
          title: "Authority & Content Expansion",
          detail: "Build topical depth and quality backlinks to climb competitive global search results.",
        },
        {
          title: "Measurement & CRO Iteration",
          detail: "Track keyword movement and conversion rates monthly to maximize organic lead volume.",
        },
      ]}
      outcomes={[
        "Compounding organic visibility across Google searches from international buyers.",
        "Lower long-term customer acquisition cost compared to paid-only channels.",
        "Clean, reliable analytics showing exactly which pages and keywords drive RFQs.",
        "Higher conversion rate from existing website traffic through UX & CTA optimization.",
      ]}
    />
  );
}
