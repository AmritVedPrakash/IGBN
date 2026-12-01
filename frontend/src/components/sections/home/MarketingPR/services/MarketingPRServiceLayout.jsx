import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const otherServices = [
  { title: "Branding", href: "/marketing-pr/services/branding" },
  { title: "Digital Marketing", href: "/marketing-pr/services/digital-marketing" },
  { title: "Performance Marketing", href: "/marketing-pr/services/performance-marketing" },
  { title: "Content & Communication", href: "/marketing-pr/services/content-communication" },
  { title: "Public Relations", href: "/marketing-pr/services/public-relations" },
  { title: "SEO & Analytics", href: "/marketing-pr/services/seo-analytics" },
];

export default function MarketingPRServiceLayout({
  title,
  eyebrow,
  tagline,
  description,
  image,
  icon: Icon,
  highlights,
  deliverables,
  processSteps,
  outcomes,
  currentHref,
}) {
  return (
    <div className="min-h-screen w-full bg-[#020D18] text-[#F4F5F6]">
      {/* Breadcrumb */}
      <div className="border-b border-[#725021]/60 bg-[#03111F] px-4 py-3 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-2 text-[16px] text-[#AAB4BE]">
          <Link to="/" className="transition hover:text-[#D69A2B]">
            Home
          </Link>
          <ChevronRight size={16} />
          <Link to="/marketing-pr" className="transition hover:text-[#D69A2B]">
            Marketing &amp; PR
          </Link>
          <ChevronRight size={16} />
          <span className="font-semibold text-[#F0C168]">{title}</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1500px] space-y-8 px-4 py-10 sm:px-6 lg:px-10">
        {/* Hero Card */}
        <div className="overflow-hidden rounded-2xl border border-[#725021]/80 bg-gradient-to-br from-[#031326] via-[#04182D] to-[#020D18] p-6 shadow-[0_14px_45px_rgba(0,0,0,0.45)] sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Link
                to="/marketing-pr"
                className="mb-4 inline-flex items-center gap-2 text-[16px] font-semibold text-[#F0C168] transition hover:underline"
              >
                <ArrowLeft size={17} />
                Back to All Marketing &amp; PR Services
              </Link>

              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D69A2B] bg-[#D69A2B]/15 text-[#F0C168]">
                  <Icon size={24} />
                </span>
                <span className="text-[16px] font-bold uppercase tracking-widest text-[#F0C168]">
                  {eyebrow}
                </span>
              </div>

              <h1 className="mt-3 font-serif text-[32px] font-bold uppercase leading-tight text-white sm:text-[42px]">
                {title}
              </h1>

              <p className="mt-2 text-[18px] font-semibold text-[#F0C168]">
                {tagline}
              </p>

              <p className="mt-3 max-w-[680px] text-[16px] leading-relaxed text-[#CBD5E1]">
                {description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#725021]/70 bg-[#020D18]/85 px-4 py-3"
                  >
                    <div className="font-serif text-[20px] font-bold text-[#F0C168]">
                      {item.value}
                    </div>
                    <div className="mt-0.5 text-[16px] text-[#CBD5E1]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#F0C168] bg-gradient-to-r from-[#F0C168] to-[#D69A2B] px-6 py-3 text-[16px] font-bold text-[#07111B] shadow-[0_8px_24px_rgba(214,154,43,0.28)] transition hover:-translate-y-0.5"
                >
                  Request a Proposal
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/marketing-pr"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D69A2B]/60 bg-[#041527] px-5 py-3 text-[16px] font-semibold text-white transition hover:border-[#F0C168]"
                >
                  View Marketing Plans
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#D69A2B]/50 shadow-2xl">
              <img
                src={image}
                alt={title}
                className="h-[300px] w-full object-cover sm:h-[360px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020D18] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-[#D69A2B]/40 bg-[#03111F]/90 px-4 py-2.5 backdrop-blur">
                <span className="text-[16px] font-semibold text-[#F0C168]">
                  IGBN Marketing &amp; PR
                </span>
                <span className="text-[16px] font-medium text-white">
                  Global Brand Growth
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* What We Deliver */}
        <section className="rounded-2xl border border-[#725021]/80 bg-[#03111F] p-6 sm:p-8">
          <div className="border-b border-[#725021]/50 pb-4">
            <p className="text-[16px] font-bold uppercase tracking-wider text-[#F0C168]">
              What&apos;s Included
            </p>
            <h2 className="mt-1 font-serif text-[26px] font-bold text-white sm:text-[30px]">
              Core {title} Deliverables
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-[#725021]/60 bg-[#020D18] p-5 transition hover:border-[#D69A2B]"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={20} className="shrink-0 text-[#F0C168]" />
                  <h3 className="text-[18px] font-bold text-white">{item.name}</h3>
                </div>
                <p className="mt-2.5 text-[16px] leading-relaxed text-[#CBD5E1]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Execution Process & Business Outcomes */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#725021]/80 bg-[#03111F] p-6 sm:p-8">
            <p className="text-[16px] font-bold uppercase tracking-wider text-[#F0C168]">
              How We Execute
            </p>
            <h2 className="mt-1 font-serif text-[24px] font-bold text-white">
              4-Step Execution Framework
            </h2>

            <div className="mt-5 space-y-4">
              {processSteps.map((step, idx) => (
                <div
                  key={step.title}
                  className="flex items-start gap-4 rounded-xl border border-[#725021]/50 bg-[#020D18] p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D69A2B] bg-[#D69A2B]/15 text-[16px] font-bold text-[#F0C168]">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-[18px] font-bold text-white">{step.title}</h3>
                    <p className="mt-1 text-[16px] leading-relaxed text-[#CBD5E1]">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col justify-between rounded-2xl border border-[#725021]/80 bg-[#03111F] p-6 sm:p-8">
            <div>
              <p className="text-[16px] font-bold uppercase tracking-wider text-[#F0C168]">
                Impact &amp; Results
              </p>
              <h2 className="mt-1 font-serif text-[24px] font-bold text-white">
                Key Business Outcomes
              </h2>

              <ul className="mt-5 space-y-3.5">
                {outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 rounded-xl border border-[#725021]/40 bg-[#020D18] p-4 text-[16px] text-[#E2E8F0]"
                  >
                    <Sparkles size={19} className="mt-0.5 shrink-0 text-[#F0C168]" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-[#D69A2B]/50 bg-gradient-to-r from-[#061A2F] to-[#041222] p-5">
              <p className="text-[16px] font-semibold text-white">
                Ready to scale your brand with our {title} team?
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#F0C168] to-[#D69A2B] px-5 py-2.5 text-[16px] font-bold text-[#07111B]"
              >
                Book Strategy Call
                <ArrowRight size={17} />
              </Link>
            </div>
          </section>
        </div>

        {/* Explore Other Services */}
        <section className="rounded-2xl border border-[#725021]/80 bg-[#03111F] p-6">
          <h2 className="font-serif text-[22px] font-bold text-white">
            Explore Other Marketing &amp; PR Services
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {otherServices
              .filter((s) => s.href !== currentHref)
              .map((service) => (
                <Link
                  key={service.href}
                  to={service.href}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#725021]/70 bg-[#020D18] px-4 py-2.5 text-[16px] font-semibold text-[#E2E8F0] transition hover:border-[#D69A2B] hover:text-[#F0C168]"
                >
                  {service.title}
                  <ArrowRight size={16} />
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
