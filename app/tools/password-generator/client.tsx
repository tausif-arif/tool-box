"use client";
import { useState, useCallback } from "react";
import { Lock, RefreshCw, Copy, Check, Shield } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RelatedTools from "@/components/RelatedTools";
import { getRelatedTools } from "@/lib/tools";

function getStrength(pw: string) {
  if (!pw) return { label: "", pct: 0, color: "var(--border)" };
  let s = 0;
  if (pw.length >= 12) s++;
  if (pw.length >= 20) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[a-z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  if (s <= 2) return { label: "Weak", pct: 25, color: "var(--red)" };
  if (s <= 3) return { label: "Fair", pct: 50, color: "#f59e0b" };
  if (s <= 4) return { label: "Good", pct: 75, color: "#3b82f6" };
  return { label: "Strong", pct: 100, color: "var(--green)" };
}

export default function PasswordClient() {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState({ upper: true, lower: true, numbers: true, symbols: false });
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    let chars = "";
    if (opts.upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (opts.lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (opts.numbers) chars += "0123456789";
    if (opts.symbols) chars += "!@#$%^&*()-_=+[]{}|;:,.<>?";
    if (!chars) return;
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    setPassword(Array.from(arr).map(n => chars[n % chars.length]).join(""));
    setCopied(false);
  }, [length, opts]);

  const copy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const strength = getStrength(password);

  return (
    <div className="page">
      <AdBanner slot="top" />

      <div className="tool-header">
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:"#edf7f2",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <Lock size={20} color="#3d9970" />
          </div>
          <h1>Password Generator</h1>
        </div>
        <p>Create a strong, secure password. Uses cryptographic randomness built into your browser.</p>
      </div>

      <div className="card-flat" style={{ padding:24,marginBottom:16 }}>
        {/* Output */}
        <div style={{ background:"var(--bg-subtle)",borderRadius:12,padding:"14px 18px",display:"flex",alignItems:"center",gap:12,marginBottom:20,minHeight:54 }}>
          <Shield size={16} color={strength.color || "var(--text-3)"} style={{ flexShrink:0 }} />
          <span className="font-mono" style={{ flex:1,fontSize:15,letterSpacing:"0.06em",color:password?"var(--text-1)":"var(--text-3)",wordBreak:"break-all" }}>
            {password || "Click Generate…"}
          </span>
          <button
            className="btn"
            onClick={copy}
            disabled={!password}
            style={{ background:copied?"var(--green-bg)":"var(--bg-surface)",color:copied?"var(--green)":"var(--text-2)",border:"1px solid var(--border)",padding:"6px 14px",borderRadius:8,fontSize:13 }}
          >
            {copied ? <><Check size={13} /> Copied!</> : <><Copy size={13} /> Copy</>}
          </button>
        </div>

        {/* Strength */}
        {password && (
          <div style={{ marginBottom:20 }}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8 }}>
              <span style={{ fontSize:12,color:"var(--text-3)" }}>Password strength</span>
              <span style={{ fontSize:12,fontWeight:700,color:strength.color }}>{strength.label}</span>
            </div>
            <div style={{ height:5,background:"var(--border)",borderRadius:99,overflow:"hidden" }}>
              <div style={{ height:"100%",width:`${strength.pct}%`,background:strength.color,borderRadius:99,transition:"all 0.4s ease" }} />
            </div>
          </div>
        )}

        {/* Length */}
        <div style={{ marginBottom:24 }}>
          <div style={{ display:"flex",justifyContent:"space-between",marginBottom:10 }}>
            <label style={{ fontSize:14,color:"var(--text-2)",fontWeight:500 }}>Length</label>
            <span className="font-mono" style={{ fontSize:14,fontWeight:700,color:"var(--accent)" }}>{length}</span>
          </div>
          <input type="range" min={8} max={64} value={length} onChange={e=>setLength(+e.target.value)} />
        </div>

        {/* Options */}
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24 }}>
          {[
            { key:"upper", label:"Uppercase A–Z" },
            { key:"lower", label:"Lowercase a–z" },
            { key:"numbers", label:"Numbers 0–9" },
            { key:"symbols", label:"Symbols !@#$" },
          ].map(({ key, label }) => (
            <label key={key} style={{
              display:"flex",alignItems:"center",gap:10,padding:"12px 14px",
              background:opts[key as keyof typeof opts]?"var(--accent-bg)":"var(--bg-subtle)",
              borderRadius:10,cursor:"pointer",
              border:`1.5px solid ${opts[key as keyof typeof opts]?"var(--accent)":"transparent"}`,
              transition:"all 0.15s",
            }}>
              <input type="checkbox" checked={opts[key as keyof typeof opts]} onChange={e=>setOpts(o=>({...o,[key]:e.target.checked}))} />
              <span style={{ fontSize:13,fontWeight:500,color:"var(--text-1)" }}>{label}</span>
            </label>
          ))}
        </div>

        <button className="btn btn-primary" onClick={generate} style={{ width:"100%",padding:13,fontSize:15,borderRadius:12 }}>
          <RefreshCw size={16} /> Generate Password
        </button>
      </div>

      <AdBanner slot="bottom" />
      <RelatedTools tools={getRelatedTools("password-generator")} />
    </div>
  );
}
