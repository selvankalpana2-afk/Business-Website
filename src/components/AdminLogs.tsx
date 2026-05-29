import { useEffect, useState } from "react";
import { X, RefreshCw, Layers, Shield, FileText, Calendar } from "lucide-react";
import { InquiryLog } from "../types";

interface AdminLogsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminLogs({ isOpen, onClose }: AdminLogsProps) {
  const [logs, setLogs] = useState<InquiryLog[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const fetchLogs = async () => {
    setIsLoading(true);
    setErrorText(null);
    try {
      const res = await fetch("/api/inquiries");
      if (!res.ok) {
        throw new Error("HTTP connection error, check dev server logs.");
      }
      const data = await res.json();
      setLogs(data);
    } catch (err: any) {
      console.error(err);
      setErrorText("Failed to retrieve server-side inquiry logs. Please confirm server is listening.");
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-fetch logs when opened
  useEffect(() => {
    if (isOpen) {
      fetchLogs();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#121212]/60 animate-fade-in">
      {/* Absolute Backdrop close trigger */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Panel sliding over */}
      <div className="relative w-full max-w-3xl h-full bg-[#F4F4F1] shadow-none flex flex-col animate-slide-left z-10 border-l border-[#121212]">
        
        {/* Header toolbar */}
        <div className="bg-[#121212] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-none border border-white/20 bg-white/10 text-white font-mono text-xs font-bold">
              DB
            </div>
            <div>
              <h3 className="font-display text-xs font-black tracking-widest uppercase block">SESSION REGISTRY LOGGER</h3>
              <p className="text-[9px] font-mono text-white/50 mt-0.5 tracking-wider uppercase">
                Active in-RAM DB variables
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchLogs}
              title="Refresh Inquiries Database"
              className="rounded-none p-1.5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
            >
              <RefreshCw className={`h-4.5 w-4.5 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={onClose}
              className="rounded-none p-1.5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {errorText && (
            <div className="rounded-none bg-red-50 border border-red-300 font-mono text-xs text-red-800 p-4">
              {errorText}
            </div>
          )}

          {isLoading && logs.length === 0 ? (
            <div className="h-40 flex flex-col items-center justify-center text-[#121212]/50 gap-3">
              <RefreshCw className="h-5 w-5 animate-spin text-[#121212]/50" />
              <span className="text-xs font-mono uppercase tracking-widest">Synchronizing records...</span>
            </div>
          ) : logs.length === 0 ? (
            <div className="text-center py-20 text-[#121212]/50 space-y-3">
              <Layers className="h-8 w-8 mx-auto text-[#121212]/40" />
              <p className="text-xs font-bold font-mono uppercase tracking-wider text-[#121212]">No Client Inquiries Registered</p>
              <p className="text-[11px] leading-relaxed max-w-sm mx-auto font-serif italic text-[#121212]/60">
                Database variables represent active Memory cache blocks. Please navigate back to submit target parameters.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-none border border-[#121212]/15 bg-white p-5.5 text-left relative overflow-hidden transition-colors hover:border-[#121212]/40"
                >
                  <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#121212]" />
                  
                  {/* Inquirer Details row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#121212]/10 pb-4 mb-4 text-xs font-mono uppercase tracking-tight text-[#121212]/60">
                    <div className="space-y-1">
                      <p className="text-[9px] text-[#121212]/40 font-bold tracking-wider">// Client profiles</p>
                      <h4 className="font-black text-[#121212] text-sm tracking-tight normal-case">{log.name}</h4>
                      <p className="text-xs text-[#121212]/80 normal-case">{log.company} ({log.email})</p>
                    </div>
                    <div className="sm:text-right space-y-1">
                      <p className="text-[9px] text-[#121212]/40 font-bold tracking-wider">// System department</p>
                      <span className="inline-block rounded-none bg-[#F4F4F1] border border-[#121212]/15 text-[#121212] font-black px-2.5 py-0.5 mt-0.5 text-[10px]">
                        {log.selectedService}
                      </span>
                      <p className="text-[10px] text-[#121212]/70 font-mono tracking-tight lowercase">bracket: {log.budget}</p>
                    </div>
                  </div>

                  {/* Core specifications */}
                  <div className="space-y-4">
                    <div>
                      <span className="block text-[9px] font-mono uppercase tracking-wider text-[#121212]/40 font-bold mb-1.5">
                        Client Specifications Notes
                      </span>
                      <p className="text-xs sm:text-sm text-[#121212]/80 font-serif leading-relaxed italic bg-[#F4F4F1]/40 rounded-none p-3.5 border border-[#121212]/10">
                        "{log.details}"
                      </p>
                    </div>

                    {/* AI customized Pitch solution details */}
                    {log.aiProposal && (
                      <div className="space-y-1 bg-white rounded-none p-4 border border-[#121212]/15">
                        <div className="flex items-center gap-1.5 text-[#121212]">
                          <FileText className="h-3.5 w-3.5" />
                          <span className="text-[9px] font-mono font-black uppercase tracking-wider">// AI Customized Proposal Pitch</span>
                        </div>
                        <p className="text-xs text-[#121212]/85 leading-relaxed pt-1 whitespace-pre-wrap">
                          {log.aiProposal}
                        </p>
                      </div>
                    )}

                    {/* AI Milestones timeline details */}
                    {log.aiTimeline && (
                      <div className="space-y-1 bg-white rounded-none p-4 border border-[#121212]/15 border-t-0">
                        <div className="flex items-center gap-1.5 text-[#121212]">
                          <Calendar className="h-3.5 w-3.5" />
                          <span className="text-[9px] font-mono font-black uppercase tracking-wider">// Project execution timeline</span>
                        </div>
                        <p className="text-xs text-[#121212]/85 leading-relaxed pt-1 whitespace-pre-wrap">
                          {log.aiTimeline}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Date footnote */}
                  <div className="mt-5 pt-3.5 border-t border-[#121212]/10 flex justify-between items-center text-[10px] font-mono text-[#121212]/40 uppercase tracking-widest">
                    <span>Inquiry Logged State</span>
                    <span>{new Date(log.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white border-t border-[#121212]/15 px-6 py-4 flex items-center gap-2.5 text-[10px] font-mono text-[#121212]/50 uppercase tracking-tight">
          <Shield className="h-4 w-4 text-[#121212]/40 shrink-0" />
          <span>RAM state logging serves live endpoints directly. Database refreshes successfully on submission.</span>
        </div>

      </div>
    </div>
  );
}
