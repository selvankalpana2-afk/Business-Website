export default function Hero() {
  return (
    <header className="relative bg-[#F4F4F1] border-b border-[#121212]/10 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
          
          {/* Left Column: Heavy Geometric Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left py-4">
            <span className="text-xs font-bold uppercase tracking-[0.3em] mb-6 text-[#121212]/50">
              Aura Systems Engineering Ltd. — Est. 2014
            </span>
            
            <h1 className="font-display text-5xl sm:text-7xl lg:text-[84px] leading-[0.9] font-black tracking-tight text-[#121212] mb-8 uppercase">
              SCALING THE<br />
              <span className="relative">
                NEXT FRONTIER.
              </span>
            </h1>
            
            <p className="max-w-xl text-lg leading-relaxed text-[#121212]/70 italic font-serif">
              "We engineer resilient architectures, automated workflows, and high-fidelity frontends for the world's most ambitious digital operators, turning complexity into system clarity."
            </p>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center bg-[#121212] text-white px-8 py-4 font-bold uppercase text-xs tracking-widest hover:bg-[#121212]/90 border border-[#121212] transition-colors"
              >
                Launch Systems Pilot
              </a>
              <a
                href="#estimator"
                className="inline-flex items-center justify-center border border-[#121212] text-[#121212] px-8 py-4 font-bold uppercase text-xs tracking-widest hover:bg-[#121212] hover:text-white transition-colors"
              >
                Scan Capital ROI
              </a>
            </div>
          </div>

          {/* Right Column: Split Statistical Block */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-[#121212]/10 min-h-[400px]">
            {/* Top dark block */}
            <div className="flex-1 bg-[#121212] text-white p-10 flex flex-col justify-end text-left">
              <div className="text-[64px] font-mono font-light leading-none mb-3 text-[#E0E0DB]">99.99%</div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F4F4F1]/60">
                LCP Delivery Speed Target & Server SLA Uptime Guarantee
              </p>
            </div>
            
            {/* Bottom sand block */}
            <div className="bg-[#E0E0DB] p-8 flex items-center justify-between text-[#121212]/90">
              <div>
                <p className="text-2xl font-black font-display tracking-tight">42%</p>
                <p className="text-[10px] uppercase font-bold tracking-widest opacity-60 mt-1">Average Cloud Savings</p>
              </div>
              <div className="w-12 h-[1px] bg-[#121212]/30" />
              <div className="text-right">
                <p className="text-2xl font-black font-display tracking-tight">ISO-A+</p>
                <p className="text-[10px] uppercase font-bold tracking-widest opacity-60 mt-1">Security Standard Audit</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
