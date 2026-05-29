import { Check } from "lucide-react";
import { PRICING_PLANS } from "../data";

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#F4F4F1] border-b border-[#121212]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Group - Left Column Offset Accent */}
        <div className="text-left border-l-2 border-[#121212] pl-6 md:pl-8 max-w-3xl mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#121212]/50 block mb-2">
            Engagement Scopes // Budget Models
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#121212] uppercase leading-tight">
            Completely Predictable Pricing Framework
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#121212]/70 italic font-serif">
            We reject hidden retainers and obscure margins. We align directly on structured technical scopes. Choose a project model matching your scale with clear deliverables.
          </p>
        </div>

        {/* Pricing tiers list (Sharp, square borders, high-contrast) */}
        <div className="grid gap-8 md:grid-cols-3 text-left">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-none p-7 sm:p-9 flex flex-col justify-between transition-all duration-200 ${
                plan.isPopular
                  ? "border-2 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212] md:-translate-y-2.5"
                  : "border border-[#121212]/15 bg-white hover:border-[#121212]"
              }`}
            >
              {/* Popularity badge (Square Brutalist) */}
              {plan.isPopular && (
                <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 rounded-none bg-[#121212] border border-[#121212] px-3.5 py-1 text-[9px] font-mono font-black uppercase tracking-widest text-[#F4F4F1]">
                  Primary recommended engagement
                </span>
              )}

              <div>
                {/* Plan Header */}
                <h3 className="font-display text-lg font-black tracking-tight text-[#121212] uppercase">{plan.name}</h3>
                <p className="mt-3 text-xs leading-relaxed text-[#121212]/60 min-h-[40px]">
                  {plan.description}
                </p>

                {/* Pricing values (Warm Contrast Block) */}
                <div className="mt-6 flex items-baseline gap-1.5 bg-[#F4F4F1] rounded-none px-4 py-3 border border-[#121212]/10">
                  <span className="font-display text-3xl font-black tracking-tight text-[#121212]">{plan.price}</span>
                  <span className="text-[10px] text-[#121212]/50 font-mono uppercase tracking-widest">/ {plan.period}</span>
                </div>

                {/* Features Checklist */}
                <ul className="mt-8 space-y-3.5">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#121212]/80">
                      <Check className="h-4 w-4 text-[#121212] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-10">
                <a
                  href="#inquiry"
                  className={`w-full inline-flex items-center justify-center rounded-none py-3.5 text-xs font-bold uppercase tracking-wider transition-all border border-[#121212] ${
                    plan.isPopular
                      ? "bg-[#121212] text-white hover:bg-transparent hover:text-[#121212]"
                      : "bg-transparent text-[#121212] hover:bg-[#121212] hover:text-white"
                  }`}
                >
                  {plan.ctaText}
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
