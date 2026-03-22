"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ companyName: "", supportChannels: "", teamTimezones: "", responseTimes: "", departmentRouting: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const generate = async () => {
    if (!form.companyName) { setError("Company name is required."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Error"); return; }
      setResult(data.result);
    } catch { setError("Failed to generate."); } finally { setLoading(false); }
  };

  const copy = async () => { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3">Contact Us Page Generator</h1>
          <p className="text-slate-400">Routed, helpful contact pages that get users to the right department fast.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Company Name *</label>
              <input name="companyName" value={form.companyName} onChange={handleChange} placeholder="e.g., Acme Corp"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Support Channels</label>
              <input name="supportChannels" value={form.supportChannels} onChange={handleChange}
                placeholder="e.g., Email, Phone, Live Chat, Help Center"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Team Locations / Timezones</label>
              <input name="teamTimezones" value={form.teamTimezones} onChange={handleChange}
                placeholder="e.g., San Francisco (PST), London (GMT)"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Response Time Expectations</label>
              <input name="responseTimes" value={form.responseTimes} onChange={handleChange}
                placeholder="e.g., Live chat: instant, Email: 24h"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Department Routing</label>
              <input name="departmentRouting" value={form.departmentRouting} onChange={handleChange}
                placeholder="e.g., Sales, Support, Press, Partnerships"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={generate} disabled={loading}
              className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-900 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Generating..." : "Generate Contact Us Page"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-cyan-300">Page Copy</h2>
              {result && <button onClick={copy} className="text-sm text-cyan-400 hover:text-cyan-300 border border-cyan-500/40 px-3 py-1 rounded-lg">{copied ? "✓ Copied" : "Copy"}</button>}
            </div>
            <div className="flex-1 bg-slate-800/50 rounded-xl p-5 overflow-y-auto max-h-[600px]">
              {result ? <pre className="whitespace-pre-wrap text-slate-200 text-sm leading-relaxed">{result}</pre> : (
                <div className="flex items-center justify-center h-full text-slate-500"><p>Copy will appear here...</p></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
