"use client";
import { useState } from "react";
import { ArrowLeftRight, Copy, Check, Trash2 } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RelatedTools from "@/components/RelatedTools";
import { getRelatedTools } from "@/lib/tools";

export default function Base64Client() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode"|"decode">("encode");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const run = (val: string, m: "encode"|"decode") => {
    setError("");
    if (!val.trim()) { setOutput(""); return; }
    try {
      setOutput(m==="encode" ? btoa(unescape(encodeURIComponent(val))) : decodeURIComponent(escape(atob(val.trim()))));
    } catch { setError(m==="decode"?"Not valid Base64 — please check your input.":"Encoding failed."); setOutput(""); }
  };

  const handleInput = (v: string) => { setInput(v); run(v, mode); };
  const switchMode = (m: "encode"|"decode") => { setMode(m); setInput(output); run(output, m); };
  const copy = () => { if(!output) return; navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),2000); };

  return (
    <div className="page">
      <AdBanner slot="top" />
      <div className="tool-header">
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:"#fffbeb",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <ArrowLeftRight size={20} color="#f59e0b" />
          </div>
          <h1>Base64 Tool</h1>
        </div>
        <p>Encode plain text to Base64 or decode Base64 back to readable text. Useful for developers.</p>
      </div>

      {/* Mode toggle */}
      <div style={{ display:"inline-flex",background:"var(--bg-subtle)",borderRadius:12,padding:4,gap:4,marginBottom:20,border:"1px solid var(--border)" }}>
        {(["encode","decode"] as const).map(m=>(
          <button key={m} onClick={()=>switchMode(m)} style={{
            padding:"9px 22px",borderRadius:9,border:"none",cursor:"pointer",fontSize:14,fontWeight:600,
            background:mode===m?"var(--bg-surface)":"transparent",
            color:mode===m?"var(--text-1)":"var(--text-2)",
            boxShadow:mode===m?"var(--shadow-sm)":"none",
            transition:"all 0.2s",
          }}>
            {m==="encode"?"Encode →":"← Decode"}
          </button>
        ))}
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        <div>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8 }}>
            <span className="label" style={{ margin:0 }}>{mode==="encode"?"Plain Text":"Base64"}</span>
            <button onClick={()=>{setInput("");setOutput("");setError("");}} style={{ fontSize:12,color:"var(--text-3)",background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:4 }}>
              <Trash2 size={12}/> Clear
            </button>
          </div>
          <textarea className="input" style={{ minHeight:220,resize:"none" }}
            placeholder={mode==="encode"?"Type text to encode…":"Paste Base64 to decode…"}
            value={input} onChange={e=>handleInput(e.target.value)} />
        </div>

        <div>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8 }}>
            <span className="label" style={{ margin:0 }}>{mode==="encode"?"Base64":"Plain Text"}</span>
            <button onClick={copy} disabled={!output} style={{ fontSize:12,color:copied?"var(--green)":"var(--text-3)",background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:4,fontWeight:600 }}>
              {copied?<><Check size={12}/>Copied!</>:<><Copy size={12}/>Copy</>}
            </button>
          </div>
          {error && <div style={{ padding:"10px 14px",background:"var(--red-bg)",border:"1px solid rgba(217,90,74,0.2)",borderRadius:10,color:"var(--red)",fontSize:13,marginBottom:10 }}>{error}</div>}
          <textarea className="input" style={{ minHeight:error?176:220,resize:"none",borderColor:error?"var(--red)":undefined }}
            value={output} readOnly placeholder="Output appears here…" />
        </div>
      </div>

      <AdBanner slot="bottom" />
      <RelatedTools tools={getRelatedTools("base64-encoder")} />
    </div>
  );
}
