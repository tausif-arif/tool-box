"use client";
import { useState } from "react";
import { Palette, Copy, Check } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RelatedTools from "@/components/RelatedTools";
import { getRelatedTools } from "@/lib/tools";

function hexToRgb(hex: string) {
  return { r: parseInt(hex.slice(1,3),16), g: parseInt(hex.slice(3,5),16), b: parseInt(hex.slice(5,7),16) };
}
function rgbToHsl(r:number,g:number,b:number) {
  r/=255;g/=255;b/=255;
  const max=Math.max(r,g,b),min=Math.min(r,g,b);
  let h=0,s=0;const l=(max+min)/2;
  if(max!==min){const d=max-min;s=l>0.5?d/(2-max-min):d/(max+min);switch(max){case r:h=((g-b)/d+(g<b?6:0))/6;break;case g:h=((b-r)/d+2)/6;break;case b:h=((r-g)/d+4)/6;break;}}
  return {h:Math.round(h*360),s:Math.round(s*100),l:Math.round(l*100)};
}

export default function ColorClient() {
  const [color, setColor] = useState("#e07b39");
  const [copied, setCopied] = useState<string|null>(null);

  const { r, g, b } = hexToRgb(color);
  const { h, s, l } = rgbToHsl(r,g,b);

  const formats = [
    { id:"hex", label:"HEX", value:color.toUpperCase() },
    { id:"rgb", label:"RGB", value:`rgb(${r}, ${g}, ${b})` },
    { id:"hsl", label:"HSL", value:`hsl(${h}, ${s}%, ${l}%)` },
  ];

  const copy = (id:string,val:string) => { navigator.clipboard.writeText(val); setCopied(id); setTimeout(()=>setCopied(null),2000); };

  return (
    <div className="page">
      <AdBanner slot="top" />
      <div className="tool-header">
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:"#fdf4ff",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <Palette size={20} color="#d946ef" />
          </div>
          <h1>Color Picker</h1>
        </div>
        <p>Pick any color and instantly copy its HEX, RGB, or HSL value.</p>
      </div>

      <div className="card-flat" style={{ padding:24,marginBottom:16 }}>
        {/* Big preview */}
        <div style={{ height:160,borderRadius:16,background:color,marginBottom:20,border:"1px solid var(--border)",position:"relative",display:"flex",alignItems:"flex-end",padding:14 }}>
          <div style={{ background:"rgba(0,0,0,0.35)",backdropFilter:"blur(8px)",borderRadius:8,padding:"6px 14px" }}>
            <span className="font-mono" style={{ color:"#fff",fontSize:14,fontWeight:600 }}>{color.toUpperCase()}</span>
          </div>
        </div>

        {/* Picker row */}
        <div style={{ display:"flex",alignItems:"center",gap:14,marginBottom:24 }}>
          <input type="color" value={color} onChange={e=>setColor(e.target.value)} />
          <div style={{ flex:1 }}>
            <input
              className="input"
              type="text" value={color}
              onChange={e=>{ const v=e.target.value; if(/^#[0-9A-Fa-f]{0,6}$/.test(v)) setColor(v); }}
              placeholder="#000000"
              style={{ fontFamily:"var(--font-mono)",fontSize:14 }}
            />
          </div>
        </div>

        {/* Format cards */}
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10 }}>
          {formats.map(({ id,label,value }) => (
            <button key={id} onClick={()=>copy(id,value)} style={{
              background:"var(--bg-subtle)",
              border:`1.5px solid ${copied===id?"var(--green)":"var(--border)"}`,
              borderRadius:12,padding:"14px 12px",cursor:"pointer",textAlign:"center",transition:"all 0.15s",
            }}>
              <div style={{ fontSize:11,fontWeight:700,letterSpacing:"0.08em",color:copied===id?"var(--green)":"var(--text-3)",marginBottom:6 }}>
                {copied===id?"COPIED":label}
              </div>
              <div className="font-mono" style={{ fontSize:12,color:copied===id?"var(--green)":"var(--text-1)",wordBreak:"break-all" }}>
                {value}
              </div>
              <div style={{ marginTop:8,display:"flex",justifyContent:"center" }}>
                {copied===id ? <Check size={14} color="var(--green)" /> : <Copy size={12} color="var(--text-3)" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      <AdBanner slot="bottom" />
      <RelatedTools tools={getRelatedTools("color-picker")} />
    </div>
  );
}
