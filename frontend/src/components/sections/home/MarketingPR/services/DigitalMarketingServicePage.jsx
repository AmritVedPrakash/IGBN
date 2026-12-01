import { Sparkles } from "lucide-react";
import digitalMarketingImage from "../../../../../assets/marketing-pr/service-digital-marketing.jpg";
import MarketingPRServiceLayout from "./MarketingPRServiceLayout";

export default function DigitalMarketingServicePage() {
  return (
    <MarketingPRServiceLayout
      title="Digital Marketing"
      eyebrow="Social Presence & Engagement"
      tagline="Turn your digital channels into active global business-building engines."
      description="From executive LinkedIn positioning to high-impact Instagram, Facebook, and YouTube storytelling, we manage your complete digital footprint to attract buyers, partners, and talent."
      image={digitalMarketingImage}
      icon={Sparkles}
      currentHref="/marketing-pr/services/digital-marketing"
      highlights={[
        { value: "4+", label: "Core Social Channels" },
        { value: "Monthly", label: "Structured Content Calendar" },
        { value: "B2B + D2C", label: "Audience-Tailored Creatives" },
      ]}
      deliverables={[
        {
          name: "Social Media Management",
          detail:
            "End-to-end monthly calendars, creative design, copywriting, scheduling, and community engagement across all major platforms.",
        },
        {
          name: "LinkedIn Marketing",
          detail:
            "B2B company page growth, founder thought-leadership posts, product showcases, and decision-maker outreach.",
        },
        {
          name: "Instagram & Facebook",
          detail:
            "Visual reels, carousels, factory walkthroughs, and brand stories designed to build awareness and engagement.",
        },
        {
          name: "YouTube Marketing",
          detail:
            "Channel optimization, product demo playlists, corporate film publishing, thumbnails, and keyword-rich video descriptions.",
        },
        {
          name: "Content Strategy",
          detail:
            "Data-backed topic pillars balancing product education, industry authority, customer proof, and export readiness.",
        },
      ]}
      processSteps={[
        {
          title: "Channel Audit & Setup",
          detail: "Optimize profiles, bios, banners, and tracking across LinkedIn, Instagram, Facebook, and YouTube.",
        },
        {
          title: "Content Calendar Planning",
          detail: "Map monthly themes, product highlights, trade events, and campaign hooks in advance.",
        },
        {
          title: "Creative Production & Publishing",
          detail: "Design branded graphics, edit short-form videos, and publish consistently at peak times.",
        },
        {
          title: "Analytics & Optimization",
          detail: "Review reach, engagement, and profile inquiries monthly to double down on winning formats.",
        },
      ]}
      outcomes={[
        "Consistent, credible online presence when international buyers research your company.",
        "Steady growth in targeted followers across decision-makers and industry peers.",
        "Higher inbound inquiries directly from LinkedIn, YouTube, and Instagram.",
        "Zero daily workload on your internal team with end-to-end managed execution.",
      ]}
    />
  );
}
