"use client";
import { useState } from "react";
import { Cake, CalendarDays } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RelatedTools from "@/components/RelatedTools";
import { getRelatedTools } from "@/lib/tools";

export default function AgeClient() {
  const [dob, setDob] = useState("");
  const [result, setResult] = useState<null|{ years:number;months:number;days:number;totalDays:number;nextBirthday:string;daysUntil:number }>(null);

  const calculate = () => {
    if (!dob) return;
    const birth = new Date(dob), now = new Date();
    if (birth > now) return;
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    if (days < 0) { months--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (months < 0) { years--; months += 12; }
    const totalDays = Math.floor((now.getTime() - birth.getTime()) / 86400000);
    let nextBd = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBd <= now) nextBd = new Date(now.getFullYear()+1, birth.getMonth(), birth.getDate());
    const daysUntil = Math.ceil((nextBd.getTime() - now.getTime()) / 86400000);
    const nextBirthday = nextBd.toLocaleDateString("en-US", { month:"long",day:"numeric",year:"numeric" });
    setResult({ years, months, days, totalDays, nextBirthday, daysUntil });
  };

  return (
    <div className="page">
      <AdBanner slot="top" />
      <div className="tool-header">
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:"#fdf0e7",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <Cake size={20} color="#e07b39" />
          </div>
          <h1>Age Calculator</h1>
        </div>
        <p>Find your exact age in years, months, and days — plus when your next birthday is.</p>
      </div>

      <div className="card-flat" style={{ padding:24,marginBottom:16 }}>
        <label className="label">Date of Birth</label>
        <input className="input" type="date" value={dob} onChange={e=>{setDob(e.target.value);setResult(null);}} max={new Date().toISOString().split("T")[0]} style={{ marginBottom:14,height:48 }} />
        <button className="btn btn-primary" onClick={calculate} disabled={!dob} style={{ width:"100%",padding:13,borderRadius:12,fontSize:15 }}>
          <CalendarDays size={16} /> Calculate My Age
        </button>

        {result && (
          <div style={{ marginTop:28 }}>
            <div style={{ textAlign:"center",background:"var(--bg-subtle)",borderRadius:16,padding:"28px 20px",marginBottom:14 }}>
              <div className="font-display" style={{ fontSize:72,fontWeight:800,color:"var(--accent)",lineHeight:1 }}>{result.years}</div>
              <div style={{ fontSize:16,color:"var(--text-2)",marginTop:4 }}>years old</div>
              <div style={{ display:"flex",gap:28,justifyContent:"center",marginTop:16 }}>
                <div><span className="font-display" style={{ fontSize:24,fontWeight:700,color:"var(--text-1)" }}>{result.months}</span><span style={{ fontSize:13,color:"var(--text-3)",marginLeft:5 }}>months</span></div>
                <div><span className="font-display" style={{ fontSize:24,fontWeight:700,color:"var(--text-1)" }}>{result.days}</span><span style={{ fontSize:13,color:"var(--text-3)",marginLeft:5 }}>days</span></div>
              </div>
            </div>

            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10 }}>
              <div className="stat-pill">
                <div className="font-display" style={{ fontSize:20,fontWeight:700,color:"var(--text-1)" }}>{result.totalDays.toLocaleString()}</div>
                <div style={{ fontSize:12,color:"var(--text-3)",marginTop:3 }}>Total days lived</div>
              </div>
              <div className="stat-pill">
                <div className="font-display" style={{ fontSize:20,fontWeight:700,color:result.daysUntil===0?"var(--green)":"#7c5cbf" }}>
                  {result.daysUntil===0?"🎉 Today!": `${result.daysUntil} days`}
                </div>
                <div style={{ fontSize:12,color:"var(--text-3)",marginTop:3 }}>Until next birthday</div>
              </div>
            </div>

            <div style={{ marginTop:10,padding:"12px 18px",background:"var(--bg-subtle)",borderRadius:12,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
              <span style={{ fontSize:13,color:"var(--text-3)" }}>Next birthday</span>
              <span style={{ fontSize:14,fontWeight:600,color:"var(--text-1)" }}>{result.nextBirthday}</span>
            </div>
          </div>
        )}
      </div>

      <AdBanner slot="bottom" />
      <RelatedTools tools={getRelatedTools("age-calculator")} />
    </div>
  );
}
