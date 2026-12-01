import { Megaphone } from "lucide-react";
import publicRelationsImage from "../../../../../assets/marketing-pr/service-public-relations.jpg";
import MarketingPRServiceLayout from "./MarketingPRServiceLayout";

export default function PublicRelationsServicePage() {
  return (
    <MarketingPRServiceLayout
      title="Public Relations"
      eyebrow="Media Authority & Reputation"
      tagline="Earn credible media coverage and build lasting trust across global markets."
      description="We position your brand and leadership in respected business, trade, and industry publications—strengthening credibility with international buyers, banks, and partners."
      image={publicRelationsImage}
      icon={Megaphone}
      currentHref="/marketing-pr/services/public-relations"
      highlights={[
        { value: "Global PR", label: "Trade & Business Media" },
        { value: "Executive", label: "Founder Thought Leadership" },
        { value: "24/7", label: "Reputation Protection" },
      ]}
      deliverables={[
        {
          name: "Press Releases",
          detail:
            "Newsworthy announcements for plant expansions, export milestones, partnerships, certifications, and product launches.",
        },
        {
          name: "Media Relations",
          detail:
            "Targeted pitching and editorial placements across national business dailies, trade portals, and global industry journals.",
        },
        {
          name: "Reputation Management",
          detail:
            "Proactive brand narrative building, search-result reputation strengthening, and positive stakeholder visibility.",
        },
        {
          name: "Crisis Communication",
          detail:
            "Rapid-response messaging playbooks, holding statements, and media guidance to protect brand trust during sensitive events.",
        },
        {
          name: "Founder & Executive PR",
          detail:
            "Authored opinion pieces, leadership interviews, podcast appearances, and industry panel positioning.",
        },
      ]}
      processSteps={[
        {
          title: "Story Mining & Angle Creation",
          detail: "Identify compelling milestones, export stories, and industry insights worth media coverage.",
        },
        {
          title: "Press Kit & Release Drafting",
          detail: "Prepare journalist-ready press releases, fact sheets, and executive bios.",
        },
        {
          title: "Targeted Media Outreach",
          detail: "Distribute and pitch stories directly to relevant business and trade editors.",
        },
        {
          title: "Coverage Amplification",
          detail: "Repurpose published features across LinkedIn, website press rooms, and buyer proposals.",
        },
      ]}
      outcomes={[
        "Third-party media validation that accelerates trust with overseas importers and partners.",
        "Stronger founder and corporate reputation in search results and industry circles.",
        "Preparedness and calm, structured communication during critical business moments.",
        "Credible press assets your sales team can share directly in RFQs and proposals.",
      ]}
    />
  );
}
