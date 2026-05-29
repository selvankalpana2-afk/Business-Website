import { useState } from "react";
import { Calculator, Coins, TrendingUp, Sparkles } from "lucide-react";

export default function ROIEstimator() {
  // Simulator State
  const [department, setDepartment] = useState<"eng" | "cloud" | "autom" | "consult">("eng");
  const [teamSize, setTeamSize] = useState<number>(5);
  const [hourlyRate, setHourlyRate] = useState<number>(85);
  const [scalingMultiplier, setScalingMultiplier] = useState<number>(1); // 1 = Standard, 1.4 = Pro, 2 = Global Enterprise

  // Algorithmic Estimations
  const getEfficiencyHours = () => {
    switch (department) {
      case "eng":
        return 16; // Saves 16 hours/dev per month using clean code foundations & CI/CD
      case "cloud":
        return 22; // Saves 22 hours/dev per month due to automated infrastructure & container templates
      case "autom":
        return 30; // Saves 30 dev/support hours per month through smart automation pipelines
      case "consult":
        return 12; // Saves 12 strategy alignment hours per dev monthly
    }
  };

  const savedHours = getEfficiencyHours() * teamSize;
  const monthlySavings = savedHours * hourlyRate;
  const yearlySavings = monthlySavings * 12;

  // Customized project investment estimate calculation
  const getProjectEstimate = () => {
    let base = 12000;
    if (department === "eng") base = 15000;
    if (department === "cloud") base = 25000;
    if (department === "autom") base = 20000;
    if (department === "consult") base = 8000;

    return Math.floor(base * scalingMultiplier);
  };

  const projectEstimate = getProjectEstimate();
  const netYearlyROI = yearlySavings - projectEstimate;

  return (
    <section id="estimator" className="py-20 md:py-28 bg-[#F4F4F1] border-b border-[#121212]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Group - Left Column Offset Accent */}
        <div className="text-left border-l-2 border-[#121212] pl-6 md:pl-8 max-w-3xl mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#121212]/50 block mb-2">
            Interactive ROI Engine // Allocation Scanner
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#121212] uppercase leading-tight">
            Quantify Your Operational Advantage
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#121212]/70 italic font-serif">
            Aura solutions normalize complex workflows. Adjust the metrics matrix below to outline immediate developer hours conserved, reclaimed engineering capital, and tailored project investments.
          </p>
        </div>

        {/* Simulator Workspace Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          
          {/* Left panel: Controls (Pristine clean flat borders, zero border-radii) */}
          <div className="lg:col-span-7 rounded-none border border-[#121212]/15 bg-white p-6 sm:p-10">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#121212] border-b border-[#121212]/10 pb-4 mb-8">
              Simulation Parameters
            </h3>
            
            <div className="space-y-8">
              {/* Department Target */}
              <div>
                <label className="block text-[10px] font-mono font-bold text-[#121212]/55 uppercase tracking-[0.2em] mb-4">
                  Operational Core Target /
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(["eng", "cloud", "autom", "consult"] as const).map((dep) => (
                    <button
                      key={dep}
                      type="button"
                      onClick={() => setDepartment(dep)}
                      className={`rounded-none border p-3.5 text-center text-xs font-bold uppercase tracking-widest transition-all focus:outline-none ${
                        department === dep
                          ? "border-[#121212] bg-[#121212] text-white"
                          : "border-[#121212]/15 bg-transparent text-[#121212]/70 hover:bg-[#121212]/5"
                      }`}
                    >
                      {dep === "eng" && "Platforms"}
                      {dep === "cloud" && "Cloud"}
                      {dep === "autom" && "AI Flow"}
                      {dep === "consult" && "Advisory"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 1: Team Size */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-[10px] font-mono font-bold text-[#121212]/55 uppercase tracking-[0.2em]">
                    Active Engineering Squad Size /
                  </label>
                  <span className="font-mono text-xs font-bold text-[#121212] bg-[#E0E0DB] px-3.5 py-1 border border-[#121212]/20">
                    {teamSize} Dev{teamSize > 1 ? "s" : ""}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  value={teamSize}
                  onChange={(e) => setTeamSize(parseInt(e.target.value))}
                  className="w-full h-1 bg-[#121212]/15 appearance-none cursor-pointer accent-[#121212]"
                />
                <div className="flex justify-between text-[10px] text-[#121212]/40 font-mono mt-1.5">
                  <span>1 Operator</span>
                  <span>20 Operators</span>
                  <span>40 Operators</span>
                </div>
              </div>

              {/* Slider 2: Dev Billing Rate */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-[10px] font-mono font-bold text-[#121212]/55 uppercase tracking-[0.2em]">
                    Hourly Resource Allocation Rate /
                  </label>
                  <span className="font-mono text-xs font-bold text-[#121212] bg-[#E0E0DB] px-3.5 py-1 border border-[#121212]/20">
                    ${hourlyRate} / hour
                  </span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="180"
                  step="5"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                  className="w-full h-1 bg-[#121212]/15 appearance-none cursor-pointer accent-[#121212]"
                />
                <div className="flex justify-between text-[10px] text-[#121212]/40 font-mono mt-1.5">
                  <span>$30 / hr</span>
                  <span>$105 / hr</span>
                  <span>$180 / hr</span>
                </div>
              </div>

              {/* Scaling Architecture Toggle */}
              <div>
                <label className="block text-[10px] font-mono font-bold text-[#121212]/55 uppercase tracking-[0.2em] mb-4">
                  SLA Requirements & Risk Mitigation Tier /
                </label>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    { value: 1, label: "Core Standard", desc: "Single region setup" },
                    { value: 1.4, label: "Enterprise Pro", desc: "Hardened guardrails" },
                    { value: 2.0, label: "Global Redundant", desc: "Multi-cluster sync" }
                  ].map((tier) => (
                    <button
                      key={tier.value}
                      type="button"
                      onClick={() => setScalingMultiplier(tier.value)}
                      className={`rounded-none border p-4 text-left transition-all focus:outline-none flex flex-col justify-between ${
                        scalingMultiplier === tier.value
                          ? "border-[#121212] bg-[#121212]/5"
                          : "border-[#121212]/15 bg-transparent text-[#121212]/70 hover:border-[#121212]"
                      }`}
                    >
                      <span className="text-xs font-extrabold uppercase tracking-widest text-[#121212]">
                        {tier.label}
                      </span>
                      <span className="text-[10px] text-[#121212]/60 mt-1">{tier.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right panel: Results Card (Symmetric, high contrast offsets) */}
          <div className="lg:col-span-5 relative w-full flex flex-col">
            <div className="relative flex-1 rounded-none border border-[#121212] bg-[#121212] text-[#F4F4F1] p-6 sm:p-10 shadow-[6px_6px_0px_0px_#E0E0DB] md:shadow-[8px_8px_0px_0px_#E0E0DB] flex flex-col justify-between overflow-hidden">
              
              <div>
                {/* Header info bar */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-8">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-[#E0E0DB]" />
                    <span className="text-[10px] font-mono tracking-[0.25em] text-white/50 uppercase">Analysis Engine //</span>
                  </div>
                  <span className="flex h-2.5 w-2.5 bg-[#E0E0DB]/80" />
                </div>

                <div className="space-y-8">
                  {/* Metric 1 */}
                  <div>
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#E0E0DB]/55 uppercase block">Conserved Engineering Hours / Mo</span>
                    <strong className="text-3xl sm:text-4xl font-display font-black text-white mt-2 block tracking-tight uppercase">
                      {savedHours} Hours
                    </strong>
                    <span className="text-[11px] text-[#E0E0DB]/60 mt-1 block italic font-serif">
                      * Standardized efficiency metrics based on historical Aura deployment audits.
                    </span>
                  </div>

                  {/* Metric 2 */}
                  <div>
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#E0E0DB]/55 uppercase block">Yearly Reclaimed Engineering Capital</span>
                    <strong className="text-3xl sm:text-4xl font-display font-black text-[#E0E0DB] mt-2 block tracking-tight">
                      ${yearlySavings.toLocaleString()}
                    </strong>
                    <span className="text-[11px] text-[#E0E0DB]/60 mt-1 block italic font-serif">
                      * Direct budget reclamation opportunity.
                    </span>
                  </div>

                  {/* Metric 3 */}
                  <div className="pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-white/45 block">Est. Investment</span>
                      <strong className="text-base font-black text-white mt-1 block">
                        ${projectEstimate.toLocaleString()}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-white/45 block">Net Year 1 Yield</span>
                      <strong className="text-base font-black text-white mt-1 block underline underline-offset-4 decoration-white/30">
                        ${(netYearlyROI > 0 ? netYearlyROI : 0).toLocaleString()}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Action Pitch */}
              <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-wider">Ready to connect?</p>
                  <p className="text-[10px] text-white/50 tracking-wide font-mono mt-0.5">// Apply this formula to your pipeline</p>
                </div>
                <a
                  href="#inquiry"
                  className="uppercase text-[11px] font-mono font-bold tracking-widest border border-white bg-white text-[#121212] px-5 py-3 hover:bg-transparent hover:text-white transition-colors text-center"
                >
                  Apply Formula
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
