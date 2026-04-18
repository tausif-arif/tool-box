"use client";
import { useState } from "react";
import { FileText, Trash2, Copy, Check } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RelatedTools from "@/components/RelatedTools";
import { getRelatedTools } from "@/lib/tools";

export default function WordCounterClient() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, "").length;
  const sentences = text.trim() === "" ? 0 : text.split(/[.!?]+/).filter(s => s.trim()).length;
  const paragraphs = text.trim() === "" ? 0 : text.split(/\n\s*\n/).filter(p => p.trim()).length;
  const readTime = Math.max(1, Math.ceil(words / 200));

  const copyText = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stats = [
    { label: "Words", value: words.toLocaleString() },
    { label: "Characters", value: chars.toLocaleString() },
    { label: "No spaces", value: charsNoSpaces.toLocaleString() },
    { label: "Sentences", value: sentences.toLocaleString() },
    { label: "Paragraphs", value: paragraphs.toLocaleString() },
    { label: "Read time", value: `~${readTime} min` },
  ];

  return (
    <div className="page">
      <AdBanner slot="top" />

      <div className="tool-header">
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:"#eff6ff",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <FileText size={20} color="#3b82f6" />
          </div>
          <h1>Word Counter</h1>
        </div>
        <p>Paste or type your text below to count words, characters, and more in real time.</p>
      </div>

      {/* Stats row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:20 }}>
        {stats.map(s => (
          <div key={s.label} className="stat-pill">
            <div className="font-display" style={{ fontSize:26,fontWeight:700,color:"var(--accent)" }}>{s.value}</div>
            <div style={{ fontSize:12,color:"var(--text-3)",marginTop:3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Textarea */}
      <div className="card-flat" style={{ padding:4 }}>
        <textarea
          className="input"
          style={{ minHeight:280, border:"none", borderRadius:14, background:"transparent", fontSize:15 }}
          placeholder="Start typing or paste your text here…"
          value={text}
          onChange={e => setText(e.target.value)}
        />
      </div>

      <div style={{ display:"flex", gap:10, marginTop:14, flexWrap:"wrap" }}>
        <button className="btn btn-secondary" onClick={() => setText("")} style={{ gap:6 }}>
          <Trash2 size={15} /> Clear
        </button>
        <button className="btn btn-secondary" onClick={copyText} disabled={!text}>
          {copied ? <><Check size={15} color="var(--green)" /> Copied!</> : <><Copy size={15} /> Copy text</>}
        </button>
      </div>

      <AdBanner slot="bottom" />
      <RelatedTools tools={getRelatedTools("word-counter")} />
    </div>
  );
}
