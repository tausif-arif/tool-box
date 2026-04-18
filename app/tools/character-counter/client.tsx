"use client";
import { useState } from "react";
import { Type, Trash2 } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RelatedTools from "@/components/RelatedTools";
import { getRelatedTools } from "@/lib/tools";

const PLATFORMS = [
  { name:"Twitter / X", limit:280, color:"#1d9bf0" },
  { name:"Instagram caption", limit:2200, color:"#e1306c" },
  { name:"LinkedIn post", limit:3000, color:"#0a66c2" },
  { name:"Facebook post", limit:63206, color:"#1877f2" },
];

export default function CharacterClient() {
  const [text, setText] = useState("");

  const chars = text.length;
  const noSpaces = text.replace(/\s/g,"").length;
  const words = text.trim()==="" ? 0 : text.trim().split(/\s+/).length;
  const lines = text.split("\n").length;

  return (
    <div className="page">
      <AdBanner slot="top" />
      <div className="tool-header">
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:"#f0f9ff",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <Type size={20} color="#0ea5e9" />
          </div>
          <h1>Character Counter</h1>
        </div>
        <p>See how many characters your text uses — and whether it fits on social media.</p>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:16 }}>
        {[{l:"Characters",v:chars},{l:"No spaces",v:noSpaces},{l:"Words",v:words},{l:"Lines",v:lines}].map(s=>(
          <div key={s.l} className="stat-pill">
            <div className="font-display" style={{ fontSize:24,fontWeight:700,color:"var(--accent)" }}>{s.v.toLocaleString()}</div>
            <div style={{ fontSize:12,color:"var(--text-3)",marginTop:3 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div className="card-flat" style={{ padding:4,marginBottom:14 }}>
        <textarea className="input" style={{ minHeight:180,border:"none",borderRadius:14,background:"transparent",fontSize:15 }}
          placeholder="Type or paste your text here…" value={text} onChange={e=>setText(e.target.value)} />
      </div>

      <button className="btn btn-secondary" onClick={()=>setText("")} style={{ marginBottom:28 }}>
        <Trash2 size={14}/> Clear
      </button>

      <p className="label">Platform character limits</p>
      <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
        {PLATFORMS.map(({ name, limit, color }) => {
          const pct = Math.min(100,(chars/limit)*100);
          const over = chars > limit;
          return (
            <div key={name} className="card-flat" style={{ padding:"16px 20px" }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}>
                <span style={{ fontSize:14,fontWeight:600,color:"var(--text-1)" }}>{name}</span>
                <span style={{ fontSize:13,fontWeight:700,color:over?"var(--red)":pct>80?"#f59e0b":"var(--text-2)" }}>
                  {chars.toLocaleString()} / {limit.toLocaleString()}{over?` (${(chars-limit).toLocaleString()} over)`:""}
                </span>
              </div>
              <div style={{ height:6,background:"var(--border)",borderRadius:99,overflow:"hidden" }}>
                <div style={{ height:"100%",width:`${pct}%`,background:over?"var(--red)":pct>80?"#f59e0b":color,borderRadius:99,transition:"width 0.2s ease" }} />
              </div>
            </div>
          );
        })}
      </div>

      <AdBanner slot="bottom" />
      <RelatedTools tools={getRelatedTools("character-counter")} />
    </div>
  );
}
