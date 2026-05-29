import { useState, FormEvent } from "react";
import { Sparkles, FileText, Calendar, Building, Send, RefreshCw, Check } from "lucide-react";
import { InquiryLog } from "../types";

interface InquiryFormProps {
  onInquirySubmitted: (newInq: InquiryLog) => void;
}

export default function InquiryForm({ onInquirySubmitted }: InquiryFormProps) {
  // Input states
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [service, setService] = useState<string>("Digital Platform Engineering");
  const [budget, setBudget] = useState<string>("$10,000 - $25,000");
  const [details, setDetails] = useState<string>("");

  // System states
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionResult, setSubmissionResult] = useState<InquiryLog | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !details) {
      setErrorText("Please fill out all mandatory fields: Name, Email, and Project Details.");
      return;
    }

    setIsSubmitting(true);
    setErrorText(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          selectedService: service,
          budget,
          details
        })
      });

      if (!res.ok) {
        throw new Error("Target server processing failed.");
      }

      const data = await res.json();
      if (data.success && data.inquiry) {
        setSubmissionResult(data.inquiry);
        onInquirySubmitted(data.inquiry);
      } else {
        throw new Error("Server returned corrupt payload data.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorText("Failed to establish server connection. Real-time API might be sleeping. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmissionResult(null);
    setName("");
    setEmail("");
    setCompany("");
    setDetails("");
  };

  return (
    <section id="inquiry" className="py-20 md:py-28 bg-[#F4F4F1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Success View */}
        {submissionResult ? (
          <div className="max-w-4xl mx-auto rounded-none border-2 border-[#121212] bg-white p-6 sm:p-10 shadow-[8px_8px_0px_0px_#121212] text-left">
            <div className="flex h-12 w-12 items-center justify-center rounded-none border border-[#121212] bg-[#E0E0DB] text-[#121212] mb-6">
              <Check className="h-6 w-6" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#121212] uppercase tracking-tight leading-tight">
              Proposal Blueprint Constructed
            </h2>
            <p className="mt-3 text-sm text-[#121212]/70 leading-relaxed max-w-2xl font-serif italic">
              Thank you, <span className="font-bold text-[#121212]">{submissionResult.name}</span>. Our corporate intelligence core has synthesized a tailored conceptual technical proposal and proposed execution roadmap for <span className="font-bold text-[#121212]">{submissionResult.company || "Your Enterprise"}</span>.
            </p>

            {/* Generated Proposal Sheet container (Sharp corners, dark border accent) */}
            <div className="mt-8 space-y-6 border border-[#121212]/20 rounded-none bg-[#F4F4F1]/50 p-5 sm:p-8 relative">
              <div className="absolute top-4 right-4 rounded-none bg-[#121212] px-2.5 py-1 text-[9px] font-mono font-bold text-white uppercase tracking-widest">
                AI SCOPE SHEETS
              </div>

              {/* Client specifications header block */}
              <div className="grid gap-4 sm:grid-cols-2 border-b border-[#121212]/10 pb-5 text-xs text-[#121212]/60 font-mono uppercase tracking-tight">
                <div className="space-y-1">
                  <p className="text-[9px] text-[#121212]/40">Client spec sheet</p>
                  <p className="text-sm font-black text-[#121212]">{submissionResult.company || "Anonymous partner"}</p>
                  <p className="normal-case">Inquirer: {submissionResult.name} ({submissionResult.email})</p>
                </div>
                <div className="space-y-1 sm:text-right">
                  <p className="text-[9px] text-[#121212]/40">Department requested</p>
                  <p className="text-sm font-black text-[#121212]">{submissionResult.selectedService}</p>
                  <p className="normal-case">Inquiry Budget Bracket: {submissionResult.budget}</p>
                </div>
              </div>

              {/* Subsection: Conceptual Solution */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-[#121212]">
                  <FileText className="h-4.5 w-4.5 shrink-0" />
                  <h3 className="font-mono text-xs font-black uppercase tracking-wider">Aura Custom Solution Pitch</h3>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#121212]/90 whitespace-pre-wrap">
                  {submissionResult.aiProposal}
                </p>
              </div>

              {/* Subsection: Simulated Timeline */}
              <div className="space-y-2.5 pt-5 border-t border-[#121212]/10">
                <div className="flex items-center gap-2 text-[#121212]">
                  <Calendar className="h-4.5 w-4.5 shrink-0" />
                  <h3 className="font-mono text-xs font-black uppercase tracking-wider">Estimated Milestone Roadmap</h3>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#121212]/90 whitespace-pre-wrap">
                  {submissionResult.aiTimeline}
                </p>
              </div>
            </div>

            {/* Inquire Action foot bar */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#121212]/10 text-xs text-[#121212]/50">
              <p className="max-w-lg font-mono uppercase tracking-tight text-[9px]">
                // Proposal saved securely in development records. Click top-right tab to observe all records.
              </p>
              <button
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 rounded-none border border-[#121212] bg-white hover:bg-[#121212] hover:text-white px-5 py-3 text-xs font-mono font-bold uppercase transition-colors text-[#121212]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Submit Another Request</span>
              </button>
            </div>

          </div>
        ) : (
          /* Input Inquiry Form view */
          <div className="max-w-4xl mx-auto grid gap-10 lg:grid-cols-12 items-start">
            
            {/* Left Column: Form Info details */}
            <div className="lg:col-span-4 text-left space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-none border border-[#121212] bg-white text-[#121212]">
                  <Building className="h-4.5 w-4.5" />
                </div>
                <span className="text-xs font-bold font-mono text-[#121212] uppercase tracking-[0.2em]">
                  Scoping Registry
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#121212] uppercase leading-tight">
                Scoping & Strategy
              </h2>
              
              <p className="text-sm text-[#121212]/70 leading-relaxed font-serif italic">
                Describe your enterprise requirements. Our models generate instant target proposals, pricing ranges, and milestone timeline forecasts using raw client parameters.
              </p>

              <div className="p-5 bg-white rounded-none border border-[#121212]/10 space-y-2">
                <span className="text-xs font-bold uppercase font-mono tracking-wider text-[#121212] block">// Instantiated Output</span>
                <p className="text-[11px] leading-relaxed text-[#121212]/60 font-mono">
                  All scopes deploy directly via server metrics, mapping infrastructure models (GCP VPC, GKE databases, OAuth secure protocols) into precise deliverables.
                </p>
              </div>
            </div>

            {/* Right Column: Ingestion Fields */}
            <div className="lg:col-span-8 rounded-none border border-[#121212] bg-white p-6 sm:p-9 shadow-none text-left">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#121212]/60">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Douglas Miller"
                      className="w-full rounded-none border border-[#121212] bg-[#F4F4F1]/30 hover:bg-[#F4F4F1]/10 px-4 py-3 text-xs placeholder-[#121212]/30 text-[#121212] uppercase font-mono focus:outline-none focus:bg-white"
                    />
                  </div>
                  
                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#121212]/60">Business Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. d.miller@acme.com"
                      className="w-full rounded-none border border-[#121212] bg-[#F4F4F1]/30 hover:bg-[#F4F4F1]/10 px-4 py-3 text-xs placeholder-[#121212]/30 text-[#121212] uppercase font-mono focus:outline-none focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Company field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#121212]/60">Company Name</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Acme Corporation"
                      className="w-full rounded-none border border-[#121212] bg-[#F4F4F1]/30 hover:bg-[#F4F4F1]/10 px-4 py-3 text-xs placeholder-[#121212]/30 text-[#121212] uppercase font-mono focus:outline-none focus:bg-white"
                    />
                  </div>

                  {/* Budget Selector */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#121212]/60">Budget Scale</label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-none border border-[#121212] bg-[#F4F4F1]/30 px-4 py-3 text-xs text-[#121212] uppercase font-mono focus:outline-none focus:bg-white"
                    >
                      <option>$5,000 - $10,000</option>
                      <option>$10,000 - $25,000</option>
                      <option>$25,000 - $50,000</option>
                      <option>$50,000 - $100,000</option>
                      <option>$100,000+</option>
                    </select>
                  </div>
                </div>

                {/* Service Department Select */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#121212]/60">Department Interest</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-none border border-[#121212] bg-[#F4F4F1]/30 px-4 py-3 text-xs text-[#121212] uppercase font-mono focus:outline-none focus:bg-white"
                  >
                    <option>Digital Platform Engineering</option>
                    <option>Enterprise Cloud & Infosec</option>
                    <option>AI Workflows & Automations</option>
                    <option>Strategic Consulting & Advisory</option>
                  </select>
                </div>

                {/* Project Details textarea */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#121212]/60">Project Requirements & System Architecture *</label>
                  <textarea
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe specific technology requests (GCP, Kubernetes, OAuth)..."
                    className="w-full rounded-none border border-[#121212] bg-[#F4F4F1]/30 hover:bg-[#F4F4F1]/10 px-4 py-3.5 text-xs placeholder-[#121212]/30 text-[#121212] uppercase font-mono focus:outline-none focus:bg-white"
                  />
                  <span className="text-[9px] text-[#121212]/40 block font-mono uppercase tracking-wide">
                    // Models analyze system attributes to draft realistic timelines and infrastructure diagrams.
                  </span>
                </div>

                {/* Error warning */}
                {errorText && (
                  <div className="rounded-none bg-red-50 border border-red-300 p-4 font-mono text-xs text-red-850">
                    {errorText}
                  </div>
                )}

                {/* Submitting buttons */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex justify-center gap-2.5 rounded-none border border-[#121212] bg-[#121212] hover:bg-transparent hover:text-[#121212] text-white py-4 text-xs font-mono font-bold uppercase tracking-widest transition-colors disabled:opacity-40"
                >
                  {isSubmitting ? (
                    <span>Synthesizing System Blueprint...</span>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-white hover:text-[#121212]" />
                      <span>Launch AI Technical Scoping</span>
                    </>
                  )}
                </button>

              </form>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
