import type { Metadata } from "next";
import { Wrench, Shield, Zap, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About | ToolBox",
  description: "ToolBox provides free, simple browser-based tools for everyone. No signup, no tracking, no cost.",
};

export default function AboutPage() {
  const values = [
    { icon: <Zap size={20} color="#e07b39" />, bg: "#fdf0e7", title: "Always Free", desc: "Every tool on ToolBox is free to use with no hidden fees, no subscriptions, and no paywalls — ever." },
    { icon: <Shield size={20} color="#3d9970" />, bg: "#edf7f2", title: "Your Data Stays Private", desc: "All tools run entirely in your browser. Nothing you type or upload is ever sent to our servers." },
    { icon: <Heart size={20} color="#ef4444" />, bg: "#fef2f2", title: "Made for Everyone", desc: "We design tools that are simple and accessible — no technical knowledge required to use any of them." },
  ];

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "56px 20px 100px" }}>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div style={{ width:56,height:56,borderRadius:18,background:"var(--accent-bg)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px" }}>
          <Wrench size={26} color="var(--accent)" />
        </div>
        <h1 className="font-display" style={{ fontSize:36,fontWeight:800,color:"var(--text-1)",marginBottom:12 }}>About ToolBox</h1>
        <p style={{ fontSize:17,color:"var(--text-2)",lineHeight:1.7,maxWidth:480,margin:"0 auto" }}>
          ToolBox is a collection of simple, free tools for everyday tasks — built for everyone, not just developers.
        </p>
      </div>

      <div style={{ display:"flex",flexDirection:"column",gap:16,marginBottom:48 }}>
        {values.map(v => (
          <div key={v.title} className="card" style={{ padding:"24px",display:"flex",gap:18,alignItems:"flex-start" }}>
            <div style={{ width:44,height:44,borderRadius:12,background:v.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
              {v.icon}
            </div>
            <div>
              <h2 className="font-display" style={{ fontSize:17,fontWeight:700,color:"var(--text-1)",marginBottom:6 }}>{v.title}</h2>
              <p style={{ fontSize:14,color:"var(--text-2)",lineHeight:1.65,margin:0 }}>{v.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding:28,background:"var(--accent-bg)",borderColor:"rgba(224,123,57,0.2)" }}>
        <h2 className="font-display" style={{ fontSize:18,fontWeight:700,color:"var(--text-1)",marginBottom:8 }}>Our mission</h2>
        <p style={{ fontSize:15,color:"var(--text-2)",lineHeight:1.7,margin:0 }}>
          We believe useful tools should be accessible to everyone — not locked behind accounts or paywalls. 
          ToolBox is supported by non-intrusive advertising. All tools will always remain free.
        </p>
      </div>
    </div>
  );
}
