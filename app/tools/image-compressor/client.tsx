"use client";
import { useState, useRef, useCallback } from "react";
import { ImageDown, Upload, Download, Trash2, ArrowRight } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RelatedTools from "@/components/RelatedTools";
import { getRelatedTools } from "@/lib/tools";

function fmt(b: number) {
  if (b === 0) return "0 B";
  const k = 1024, s = ["B","KB","MB"];
  const i = Math.floor(Math.log(b) / Math.log(k));
  return `${parseFloat((b / Math.pow(k,i)).toFixed(1))} ${s[i]}`;
}

export default function ImageClient() {
  const [original, setOriginal] = useState<{url:string;size:number;name:string;w:number;h:number}|null>(null);
  const [compressed, setCompressed] = useState<{url:string;size:number}|null>(null);
  const [quality, setQuality] = useState(80);
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement|null>(null);

  const compress = useCallback((img: HTMLImageElement, q: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    canvas.getContext("2d")!.drawImage(img, 0, 0);
    canvas.toBlob(blob => {
      if (!blob) return;
      setCompressed({ url: URL.createObjectURL(blob), size: blob.size });
      setProcessing(false);
    }, "image/jpeg", q / 100);
  }, []);

  const loadFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    setProcessing(true);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      setOriginal({ url, size: file.size, name: file.name, w: img.naturalWidth, h: img.naturalHeight });
      compress(img, quality);
    };
    img.src = url;
  }, [quality, compress]);

  const handleQuality = (q: number) => {
    setQuality(q);
    if (imgRef.current) { setProcessing(true); compress(imgRef.current, q); }
  };

  const download = () => {
    if (!compressed || !original) return;
    const a = document.createElement("a");
    a.download = `compressed_${original.name.replace(/\.[^/.]+$/,"")}.jpg`;
    a.href = compressed.url;
    a.click();
  };

  const savings = original && compressed ? Math.max(0, Math.round((1 - compressed.size / original.size) * 100)) : 0;

  return (
    <div className="page">
      <AdBanner slot="top" />

      <div className="tool-header">
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:"#eef2ff",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <ImageDown size={20} color="#6366f1" />
          </div>
          <h1>Image Compressor</h1>
        </div>
        <p>Shrink your image file size right here in the browser. Nothing is uploaded to any server.</p>
      </div>

      {/* Drop zone */}
      {!original && (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) loadFile(f); }}
          style={{
            border: `2px dashed ${dragging ? "var(--accent)" : "var(--border)"}`,
            borderRadius: 24,
            padding: "64px 24px",
            textAlign: "center",
            cursor: "pointer",
            background: dragging ? "var(--accent-bg)" : "var(--bg-surface)",
            transition: "all 0.2s",
          }}
        >
          <div style={{ width:60,height:60,borderRadius:16,background:"var(--bg-subtle)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px" }}>
            <Upload size={26} color="var(--text-3)" />
          </div>
          <p style={{ fontSize:16,fontWeight:600,color:"var(--text-1)",marginBottom:6 }}>Drop an image here</p>
          <p style={{ fontSize:13,color:"var(--text-3)" }}>or click to browse — JPG, PNG, WebP, GIF supported</p>
          <input ref={inputRef} type="file" accept="image/*" style={{ display:"none" }} onChange={e => { const f = e.target.files?.[0]; if (f) loadFile(f); }} />
        </div>
      )}

      {original && (
        <div className="card-flat" style={{ padding:24 }}>
          {/* File info */}
          <div style={{ display:"flex",alignItems:"center",gap:12,padding:"12px 16px",background:"var(--bg-subtle)",borderRadius:12,marginBottom:24 }}>
            <div style={{ width:36,height:36,borderRadius:9,background:"var(--bg-surface)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
              <ImageDown size={18} color="#6366f1" />
            </div>
            <div style={{ flex:1,minWidth:0 }}>
              <p style={{ fontSize:13,fontWeight:600,color:"var(--text-1)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{original.name}</p>
              <p style={{ fontSize:12,color:"var(--text-3)" }}>{original.w} × {original.h}px</p>
            </div>
            <button className="btn btn-ghost" onClick={() => { setOriginal(null); setCompressed(null); imgRef.current = null; }} style={{ padding:8,borderRadius:8,flexShrink:0 }}>
              <Trash2 size={15} color="var(--text-3)" />
            </button>
          </div>

          {/* Quality slider */}
          <div style={{ marginBottom:24 }}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:10 }}>
              <label style={{ fontSize:14,color:"var(--text-2)",fontWeight:500 }}>Quality</label>
              <span className="font-mono" style={{ fontSize:14,fontWeight:700,color:"var(--accent)" }}>{quality}%</span>
            </div>
            <input type="range" min={1} max={100} value={quality} onChange={e => handleQuality(+e.target.value)} />
            <div style={{ display:"flex",justifyContent:"space-between",marginTop:6 }}>
              <span style={{ fontSize:11,color:"var(--text-3)" }}>Smaller file</span>
              <span style={{ fontSize:11,color:"var(--text-3)" }}>Better quality</span>
            </div>
          </div>

          {/* Size comparison */}
          <div style={{ display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:12,alignItems:"center",marginBottom:24 }}>
            <div className="stat-pill">
              <p style={{ fontSize:11,color:"var(--text-3)",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.06em",fontWeight:700 }}>Original</p>
              <p className="font-display" style={{ fontSize:20,fontWeight:700,color:"var(--text-1)" }}>{fmt(original.size)}</p>
            </div>

            <div style={{ textAlign:"center" }}>
              <ArrowRight size={18} color="var(--text-3)" />
              {savings > 0 && (
                <div style={{ marginTop:4 }}>
                  <span className="tag" style={{ background:"var(--green-bg)",color:"var(--green)",fontSize:11 }}>
                    -{savings}%
                  </span>
                </div>
              )}
            </div>

            <div className="stat-pill">
              <p style={{ fontSize:11,color:"var(--text-3)",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.06em",fontWeight:700 }}>Compressed</p>
              <p className="font-display" style={{ fontSize:20,fontWeight:700,color:processing?"var(--text-3)":"var(--green)" }}>
                {processing ? "…" : compressed ? fmt(compressed.size) : "—"}
              </p>
            </div>
          </div>

          {/* Preview */}
          {compressed && !processing && (
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:24 }}>
              <div>
                <p className="label">Original</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={original.url} alt="Original" style={{ width:"100%",borderRadius:12,border:"1px solid var(--border)",display:"block" }} />
              </div>
              <div>
                <p className="label">Compressed</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={compressed.url} alt="Compressed" style={{ width:"100%",borderRadius:12,border:"1px solid var(--border)",display:"block" }} />
              </div>
            </div>
          )}

          <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
            <button className="btn btn-primary" onClick={download} disabled={!compressed||processing} style={{ borderRadius:12 }}>
              <Download size={15} /> Download
            </button>
            <button className="btn btn-secondary" onClick={() => inputRef.current?.click()} style={{ borderRadius:12 }}>
              <Upload size={15} /> New Image
            </button>
            <input ref={inputRef} type="file" accept="image/*" style={{ display:"none" }} onChange={e => { const f = e.target.files?.[0]; if (f) loadFile(f); }} />
          </div>
        </div>
      )}

      <AdBanner slot="bottom" />
      <RelatedTools tools={getRelatedTools("image-compressor")} />
    </div>
  );
}
