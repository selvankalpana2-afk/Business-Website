import { Star } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#F4F4F1] border-b border-[#121212]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Group - Left Column Offset Accent */}
        <div className="text-left border-l-2 border-[#121212] pl-6 md:pl-8 max-w-3xl mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#121212]/50 block mb-2">
            Operational Endorsements // Strategic Feedback
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#121212] uppercase leading-tight">
            Valued by Technical Operators
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#121212]/70 italic font-serif">
            Read what VP-level product executives and directors of engineering declare about Aura's direct speed delivery and architectural discipline.
          </p>
        </div>

        {/* Carousel / Grid of reviews (Brutalist Modern Flat Shading) */}
        <div className="grid md:grid-cols-3 gap-6 text-left">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="rounded-none border border-[#121212]/15 bg-white p-7 hover:border-[#121212] transition-colors flex flex-col justify-between"
            >
              <div>
                {/* 5-Star Row (Minimal Solid Charcoal Stars) */}
                <div className="flex gap-1 mb-5 text-[#121212]">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#121212]" />
                  ))}
                </div>
                
                <p className="text-sm italic text-[#121212]/85 leading-relaxed font-serif">
                  "{t.quote}"
                </p>
              </div>

              {/* Author alignment */}
              <div className="mt-8 pt-4.5 border-t border-[#121212]/10 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-tight text-[#121212]">{t.author}</h4>
                  <p className="text-[10px] font-mono uppercase text-[#121212]/50 mt-0.5">{t.role}</p>
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#121212]/60">
                  // {t.company}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
