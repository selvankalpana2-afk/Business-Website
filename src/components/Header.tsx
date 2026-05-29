import { Terminal } from "lucide-react";

interface HeaderProps {
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  inquiryCount: number;
}

export default function Header({ isAdminOpen, setIsAdminOpen, inquiryCount }: HeaderProps) {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-[#121212]/10 bg-[#F4F4F1]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo Brand: Artistic rotated square block */}
          <a href="#" className="group flex items-center gap-3 select-none">
            <div className="w-5.5 h-5.5 bg-[#121212] rotate-45 transition-transform duration-500 group-hover:rotate-135 shrink-0" />
            <div className="flex flex-col items-start leading-[1]">
              <span className="font-display text-xl font-black tracking-tighter text-[#121212]">AURA</span>
              <span className="font-mono text-[9px] font-bold tracking-[0.3em] text-[#121212]/40 uppercase mt-0.5">SYSTEMS</span>
            </div>
          </a>

          {/* Center Links with bold tracking-widest uppercase & line-through hovers */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-xs font-bold uppercase tracking-widest text-[#121212]/70 hover:text-[#121212] hover-line-through transition-colors">
              Solutions
            </a>
            <a href="#estimator" className="text-xs font-bold uppercase tracking-widest text-[#121212]/70 hover:text-[#121212] hover-line-through transition-colors">
              ROI Scanner
            </a>
            <a href="#consultant" className="text-xs font-bold uppercase tracking-widest text-[#121212]/70 hover:text-[#121212] hover-line-through transition-colors">
              Intelligence
            </a>
            <a href="#pricing" className="text-xs font-bold uppercase tracking-widest text-[#121212]/70 hover:text-[#121212] hover-line-through transition-colors">
              Pricing Plans
            </a>
            <a href="#inquiry" className="text-xs font-bold uppercase tracking-widest text-[#121212]/70 hover:text-[#121212] hover-line-through transition-colors">
              Contact
            </a>
          </div>

          {/* Right Controls - Modern square buttons with solid dark borders */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAdminOpen(!isAdminOpen)}
              id="header-admin-toggle"
              className={`flex items-center gap-2 px-3.5 py-2 font-mono text-[10px] font-bold uppercase transition-all duration-150 focus:outline-none border border-[#121212] ${
                isAdminOpen
                  ? "bg-[#121212] text-white"
                  : "bg-transparent text-[#121212] hover:bg-[#121212]/5"
              }`}
            >
              <Terminal className="h-3 w-3" />
              <span>LOGS</span>
              {inquiryCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center bg-[#121212] px-1 text-[9px] font-sans font-bold text-[#F4F4F1] border border-[#F4F4F1]/30">
                  {inquiryCount}
                </span>
              )}
            </button>
            
            <a
              href="#inquiry"
              className="hidden sm:inline-flex items-center justify-center border border-[#121212] bg-[#121212] px-5 py-2 text-xs font-bold uppercase tracking-widest text-white hover:bg-transparent hover:text-[#121212] transition-colors duration-200"
            >
              Consult Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
