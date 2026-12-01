import { Camera } from "lucide-react";
import contentCommunicationImage from "../../../../../assets/marketing-pr/service-content-communication.jpg";
import MarketingPRServiceLayout from "./MarketingPRServiceLayout";

export default function ContentCommunicationServicePage() {
  return (
    <MarketingPRServiceLayout
      title="Content & Communication"
      eyebrow="Messaging & Storytelling"
      tagline="Clear, persuasive corporate communication that converts global buyers."
      description="From high-converting website copy and thought-leadership blogs to investor decks and automated email campaigns, we articulate your company's strengths with clarity and authority."
      image={contentCommunicationImage}
      icon={Camera}
      currentHref="/marketing-pr/services/content-communication"
      highlights={[
        { value: "B2B Copy", label: "Conversion-Focused Writing" },
        { value: "Decks", label: "Buyer & Investor Ready" },
        { value: "Email", label: "Automated Nurture Flows" },
      ]}
      deliverables={[
        {
          name: "Content Strategy",
          detail:
            "Editorial roadmaps aligned with buyer journey stages, seasonal trade cycles, and key export product priorities.",
        },
        {
          name: "Copywriting",
          detail:
            "Crisp website pages, landing page copy, product brochures, and ad messaging built to drive action.",
        },
        {
          name: "Blog Writing",
          detail:
            "SEO-optimized industry articles, product guides, and market insights that establish domain authority.",
        },
        {
          name: "Email Marketing",
          detail:
            "Newsletters, buyer outreach sequences, product launch announcements, and automated follow-up campaigns.",
        },
        {
          name: "Corporate Presentations",
          detail:
            "Persuasive company profiles, pitch decks, and trade-show presentation decks designed for global stakeholders.",
        },
      ]}
      processSteps={[
        {
          title: "Voice & Messaging Alignment",
          detail: "Capture your technical capabilities, certifications, and unique strengths accurately.",
        },
        {
          title: "Editorial & Asset Planning",
          detail: "Prioritize decks, web copy, blogs, and email campaigns needed for your sales funnel.",
        },
        {
          title: "Drafting & Design Review",
          detail: "Write clear, jargon-free content paired with clean corporate layout and visual hierarchy.",
        },
        {
          title: "Publishing & Performance Check",
          detail: "Track open rates, read time, and downloads to sharpen future messaging.",
        },
      ]}
      outcomes={[
        "Sales teams equipped with polished company profiles and product decks for buyer meetings.",
        "Higher website conversion rates from clear, benefit-driven product descriptions.",
        "Consistent email communication keeping prospects engaged across long B2B buying cycles.",
        "Stronger organic authority through well-researched industry articles.",
      ]}
    />
  );
}
