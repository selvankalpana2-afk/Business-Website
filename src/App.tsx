import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ROIEstimator from "./components/ROIEstimator";
import AIConsultant from "./components/AIConsultant";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import InquiryForm from "./components/InquiryForm";
import AdminLogs from "./components/AdminLogs";
import { InquiryLog } from "./types";
import { Sparkles, Terminal, ArrowRight, ShieldCheck, Cpu } from "lucide-react";

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [inquiryCount, setInquiryCount] = useState<number>(1); // 1 demo inquiry on server start

  const fetchInquiryCount = async () => {
    try {
      const res = await fetch("/api/inquiries");
      if (res.ok) {
        const data = await res.json();
        setInquiryCount(data.length);
      }
    } catch (err) {
      console.error("App.tsx fetch inquiry log size error:", err);
    }
  };

  // Refetch inquiry logs size on mount to match server state
  useEffect(() => {
    fetchInquiryCount();
  }, []);

  const handleInquirySubmitted = (newInq: InquiryLog) => {
    // Increment logs counter dynamically
    setInquiryCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#F4F4F1] selection:bg-[#121212] selection:text-white overflow-x-hidden">
      {/* Header bar section */}
      <Header
        isAdminOpen={isAdminOpen}
        setIsAdminOpen={setIsAdminOpen}
        inquiryCount={inquiryCount}
      />

      {/* Hero Header Section */}
      <Hero />

      {/* Main layout container panels */}
      <main className="space-y-0">
        
        {/* Services Showcase Category list */}
        <Services />

        {/* Interactive ROI value simulator engine */}
        <ROIEstimator />

        {/* Gemini powered AI Consultant chatbot desk */}
        <AIConsultant />

        {/* Predictable pricing comparison maps */}
        <Pricing />

        {/* Client reviews & testimonials check */}
        <Testimonials />

        {/* Custom inquiry deck with live proposal rendering */}
        <InquiryForm onInquirySubmitted={handleInquirySubmitted} />

      </main>

      {/* Live admin database log drawer */}
      <AdminLogs
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      {/* Footer bar Section */}
      <footer className="bg-[#121212] text-[#F4F4F1]/60 py-16 border-t border-[#121212]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 border-b border-white/10 pb-12">
            {/* BRAND */}
            <div className="space-y-4 col-span-1 sm:col-span-2 text-left">
              <div className="flex items-center gap-3">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-none border border-white/20 bg-white/10 text-white font-mono text-xs font-bold">
                  AR
                </div>
                <span className="font-display font-black tracking-widest text-[#F4F4F1] uppercase">AURA SYSTEMS LLC</span>
              </div>
              <p className="text-xs text-[#F4F4F1]/50 max-w-sm leading-relaxed">
                Pragmatic, resilient infrastructure construction and elegant TypeScript front-ends built to secure extreme operational velocity milestones for modern enterprises.
              </p>
            </div>

            {/* QUICK LINKS */}
            <div className="text-left">
              <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-4 font-mono">// Blueprints</h4>
              <ul className="space-y-2.5 text-xs">
                <li><a href="#services" className="hover:text-white transition-colors">Services Directory</a></li>
                <li><a href="#estimator" className="hover:text-white transition-colors">ROI Calculator</a></li>
                <li><a href="#consultant" className="hover:text-white transition-colors">AI Advisor Portal</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Contracts & Pricing</a></li>
              </ul>
            </div>

            {/* TECHNICAL DEETS */}
            <div className="text-left">
              <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-4 font-mono">// Compliance</h4>
              <ul className="space-y-2.5 text-xs">
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-white/80 shrink-0" />
                  <span>SOC-2 Type-II Prepared</span>
                </li>
                <li><span>ISO-27001 Certified Standards</span></li>
                <li><span>Modular React v19 Architecture</span></li>
                <li><span>Node.js v22 Memory Cache</span></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono uppercase tracking-widest text-[#F4F4F1]/30 gap-4 text-left">
            <p>© {new Date().getFullYear()} Aura Systems LLC. All security rights are audited and reserved.</p>
            <div className="flex items-center gap-4 text-xs font-mono">
              <button
                onClick={() => setIsAdminOpen(true)}
                className="hover:text-white text-[#F4F4F1]/60 transition-colors flex items-center gap-1.5 uppercase font-bold"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>Live logs console</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
