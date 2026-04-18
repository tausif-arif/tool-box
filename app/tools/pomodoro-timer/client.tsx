"use client";
import { useState, useEffect, useRef } from "react";
import { Timer, Play, Pause, RotateCcw } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RelatedTools from "@/components/RelatedTools";
import { getRelatedTools } from "@/lib/tools";

type Mode = "focus"|"break"|"long";
const MODES: Record<Mode,{ label:string;secs:number;color:string;bg:string }> = {
  focus: { label:"Focus", secs:25*60, color:"#ef4444", bg:"#fef2f2" },
  break: { label:"Short Break", secs:5*60, color:"#3d9970", bg:"#edf7f2" },
  long:  { label:"Long Break", secs:15*60, color:"#3b82f6", bg:"#eff6ff" },
};

export default function PomodoroClient() {
  const [mode, setMode] = useState<Mode>("focus");
  const [left, setLeft] = useState(MODES.focus.secs);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const ref = useRef<ReturnType<typeof setInterval>|null>(null);

  const switchMode = (m: Mode) => { setMode(m); setLeft(MODES[m].secs); setRunning(false); if(ref.current) clearInterval(ref.current); };

  useEffect(() => {
    if (running) {
      ref.current = setInterval(() => {
        setLeft(t => {
          if (t <= 1) {
            clearInterval(ref.current!); setRunning(false);
            if (mode==="focus") setSessions(s=>s+1);
            if (Notification.permission==="granted") new Notification(mode==="focus"?"Focus session done! 🎉":"Break over — let's go!", { icon:"/favicon.ico" });
            return 0;
          }
          return t-1;
        });
      }, 1000);
    } else if (ref.current) clearInterval(ref.current);
    return () => { if(ref.current) clearInterval(ref.current); };
  }, [running, mode]);

  const mins = String(Math.floor(left/60)).padStart(2,"0");
  const secs = String(left%60).padStart(2,"0");
  const pct = (left / MODES[mode].secs) * 100;
  const C = 2 * Math.PI * 80;
  const { color, bg } = MODES[mode];

  return (
    <div className="page">
      <AdBanner slot="top" />
      <div className="tool-header">
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:"#fef2f2",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <Timer size={20} color="#ef4444" />
          </div>
          <h1>Pomodoro Timer</h1>
        </div>
        <p>Work in focused 25-minute bursts with short breaks. Used by millions to get more done.</p>
      </div>

      <div className="card-flat" style={{ padding:32,textAlign:"center",marginBottom:16 }}>
        {/* Mode tabs */}
        <div style={{ display:"inline-flex",background:"var(--bg-subtle)",borderRadius:14,padding:4,gap:4,marginBottom:36,border:"1px solid var(--border)" }}>
          {(Object.keys(MODES) as Mode[]).map(m => (
            <button key={m} onClick={()=>switchMode(m)} style={{
              padding:"8px 16px",borderRadius:10,border:"none",cursor:"pointer",fontSize:13,fontWeight:600,
              background:mode===m ? bg : "transparent",
              color:mode===m ? color : "var(--text-2)",
              transition:"all 0.2s",
            }}>{MODES[m].label}</button>
          ))}
        </div>

        {/* Circle */}
        <div style={{ position:"relative",display:"inline-block",marginBottom:32 }}>
          <svg width={192} height={192} viewBox="0 0 192 192">
            <circle cx={96} cy={96} r={80} fill="none" stroke="var(--border)" strokeWidth={8} />
            <circle cx={96} cy={96} r={80} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C*(1-pct/100)}
              transform="rotate(-90 96 96)" style={{ transition:"stroke-dashoffset 0.6s ease,stroke 0.3s" }} />
          </svg>
          <div style={{ position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
            <div className="font-display" style={{ fontSize:38,fontWeight:800,color:"var(--text-1)",letterSpacing:"-0.02em" }}>{mins}:{secs}</div>
            <div style={{ fontSize:12,color:"var(--text-3)",marginTop:2 }}>{MODES[mode].label}</div>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display:"flex",gap:12,justifyContent:"center" }}>
          <button
            className="btn"
            onClick={() => { setRunning(r=>!r); if(Notification.permission==="default") Notification.requestPermission(); }}
            style={{ background:color,color:"#fff",padding:"12px 32px",borderRadius:12,fontSize:15,fontWeight:700 }}
          >
            {running ? <><Pause size={16}/> Pause</> : <><Play size={16}/> {left===0?"Restart":"Start"}</>}
          </button>
          <button className="btn btn-secondary" onClick={()=>{ setLeft(MODES[mode].secs); setRunning(false); }} style={{ borderRadius:12 }}>
            <RotateCcw size={15}/> Reset
          </button>
        </div>

        {/* Session dots */}
        <div style={{ display:"flex",justifyContent:"center",gap:7,marginTop:24,flexWrap:"wrap" }}>
          {Array.from({length:4}).map((_,i)=>(
            <div key={i} style={{ width:28,height:7,borderRadius:99,background:i<sessions%4?"var(--accent)":"var(--border)",transition:"background 0.3s" }} />
          ))}
        </div>
        <p style={{ fontSize:12,color:"var(--text-3)",marginTop:8 }}>{sessions} session{sessions!==1?"s":""} completed today</p>
      </div>

      <AdBanner slot="bottom" />
      <RelatedTools tools={getRelatedTools("pomodoro-timer")} />
    </div>
  );
}
