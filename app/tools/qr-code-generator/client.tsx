"use client";
import { useState } from "react";
import { QrCode, Download, Trash2 } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RelatedTools from "@/components/RelatedTools";
import { getRelatedTools } from "@/lib/tools";

export default function QRClient() {
  const [input, setInput] = useState("");
  const [qrUrl, setQrUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!input.trim()) { setError("Please enter a URL or text first"); return; }
    setError(""); setLoading(true);
    try {
      const QRCode = (await import("qrcode")).default;
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const url = await QRCode.toDataURL(input.trim(), {
        width: 400, margin: 2,
        color: { dark: isDark ? "#f5f0ea" : "#1c1917", light: isDark ? "#1e1b18" : "#ffffff" },
      });
      setQrUrl(url);
    } catch { setError("Something went wrong. Please try again."); }
    finally { setLoading(false); }
  };

  const download = () => {
    const a = document.createElement("a");
    a.download = "qrcode.png"; a.href = qrUrl; a.click();
  };

  return (
    <div className="page">
      <AdBanner slot="top" />

      <div className="tool-header">
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:"#f3f0fb",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <QrCode size={20} color="#7c5cbf" />
          </div>
          <h1>QR Code Generator</h1>
        </div>
        <p>Enter a link or any text to instantly create a QR code you can download.</p>
      </div>

      <div className="card-flat" style={{ padding:24,marginBottom:16 }}>
        <label className="label">URL or Text</label>
        <input
          className="input"
          type="text"
          placeholder="https://example.com"
          value={input}
          onChange={e => { setInput(e.target.value); setError(""); }}
          onKeyDown={e => e.key === "Enter" && generate()}
          style={{ marginBottom:12, height:48 }}
        />
        {error && <p style={{ color:"var(--red)",fontSize:13,marginBottom:12 }}>{error}</p>}
        <button className="btn btn-primary" onClick={generate} disabled={loading} style={{ width:"100%",padding:13,borderRadius:12,fontSize:15 }}>
          {loading ? "Generating…" : <><QrCode size={16} /> Generate QR Code</>}
        </button>

        {qrUrl && (
          <div style={{ marginTop:28,textAlign:"center" }}>
            <div style={{ display:"inline-block",padding:16,background:"var(--bg-subtle)",borderRadius:20,border:"1px solid var(--border)",marginBottom:20 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qrUrl} alt="QR Code" style={{ display:"block",width:220,height:220,borderRadius:8 }} />
            </div>
            <div style={{ display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap" }}>
              <button className="btn btn-primary" onClick={download}>
                <Download size={15} /> Download PNG
              </button>
              <button className="btn btn-secondary" onClick={() => { setQrUrl(""); setInput(""); }}>
                <Trash2 size={15} /> Clear
              </button>
            </div>
          </div>
        )}
      </div>

      <AdBanner slot="bottom" />
      <RelatedTools tools={getRelatedTools("qr-code-generator")} />
    </div>
  );
}
