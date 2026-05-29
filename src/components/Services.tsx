import { useState } from "react";
import { Code2, CloudLightning, Cpu, Compass, X, Check, ArrowRight } from "lucide-react";
import { SERVICES } from "../data";
import { Service } from "../types";

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Helper mapping function to render corresponding Lucide component gracefully
  const renderIcon = (name: string) => {
    switch (name) {
      case "Code2":
        return <Code2 className="h-5 w-5 text-[#121212]" />;
      case "CloudLightning":
        return <CloudLightning className="h-5 w-5 text-[#121212]" />;
      case "Cpu":
        return <Cpu className="h-5 w-5 text-[#121212]" />;
      case "Compass":
        return <Compass className="h-5 w-5 text-[#121212]" />;
      default:
        return <Code2 className="h-5 w-5 text-[#121212]" />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#F4F4F1] border-b border-[#121212]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Heading Layout */}
        <div className="text-left border-l-2 border-[#121212] pl-6 md:pl-8 max-w-3xl mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#121212]/50 block mb-2">
            Systems Blueprint // Global Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#121212] uppercase leading-tight">
            Pragmatic Solutions Built For Extreme Enterprise Velocity
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#121212]/70 italic font-serif">
            We reject engineering hype to focus exclusively on highly resilient, observable, and cost-optimized system architecture. Click any capability below to explore deep specifications.
          </p>
        </div>

        {/* Categories Grid - Pure Square Minimal Borders */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 text-left">
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              onClick={() => setSelectedService(srv)}
              className="group relative cursor-pointer rounded-none border border-[#121212]/15 bg-white p-7 transition-all duration-200 hover:border-[#121212] hover:bg-[#E0E0DB]/20 flex flex-col justify-between"
            >
              <div>
                {/* Icon Wrapper - Simple flat square frame */}
                <div className="flex h-11 w-11 items-center justify-center rounded-none border border-[#121212]/10 bg-[#F4F4F1] group-hover:bg-white group-hover:border-[#121212] transition-colors mb-6">
                  {renderIcon(srv.iconName)}
                </div>

                <h3 className="font-display text-lg font-bold text-[#121212] group-hover:underline underline-offset-4 decoration-1 leading-snug uppercase tracking-tight">
                  {srv.title}
                </h3>
                <p className="text-[10px] font-mono text-[#121212]/50 mt-1.5 uppercase tracking-wider font-semibold">
                  {srv.priceEstimate}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-[#121212]/70">
                  {srv.description}
                </p>
              </div>

              {/* Action Trigger Link */}
              <div className="mt-8 pt-4 border-t border-[#121212]/10 flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider text-[#121212]">
                <span>Blueprint Specs &rarr;</span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Drawer Deep Dive - Brutalist Offset Overlay */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121212]/65 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl overflow-hidden rounded-none border-2 border-[#121212] bg-[#F4F4F1] shadow-[8px_8px_0px_0px_#121212] text-left">
              
              {/* Header dark solid line */}
              <div className="h-2 bg-[#121212]" />
              
              <div className="p-6 sm:p-10">
                {/* Header elements */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-none border border-[#121212]/40 bg-white shadow-[2px_2px_0px_0px_#121212]">
                      {renderIcon(selectedService.iconName)}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[#121212]">{selectedService.title}</h3>
                      <p className="text-xs font-mono text-[#121212]/60 font-medium mt-0.5">{selectedService.priceEstimate}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="border border-[#121212] bg-white p-1.5 text-[#121212] hover:bg-[#121212] hover:text-white transition-colors"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>

                {/* Body details */}
                <div className="mt-8 space-y-6">
                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-[#121212]/50 uppercase tracking-[0.2em]">
                      Functional Domain Overview /
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#121212]/80 font-serif italic">
                      "{selectedService.fullDetails}"
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-[#121212]/50 uppercase tracking-[0.2em]">
                      Standard Package Manifest /
                    </h4>
                    <ul className="mt-3.5 grid gap-2 md:grid-cols-2">
                      {selectedService.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-[#121212]/80">
                          <Check className="h-4 w-4 text-[#121212] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Context prompt button */}
                  <div className="pt-8 border-t border-[#121212]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-[11px] text-[#121212]/60 font-mono">
                      // Estimate your custom operational budget instantly.
                    </span>
                    <a
                      href="#estimator"
                      onClick={() => setSelectedService(null)}
                      className="inline-flex items-center justify-center border border-[#121212] bg-[#121212] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-transparent hover:text-[#121212] transition-colors"
                    >
                      <span>Trigger Budget Scanner</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
