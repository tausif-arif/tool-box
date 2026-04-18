"use client";
import { Mail, MessageSquare, Send } from "lucide-react";

export default function ContactForm() {
  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: "56px 20px 100px" }}>
      <div style={{ textAlign:"center",marginBottom:48 }}>
        <div style={{ width:56,height:56,borderRadius:18,background:"var(--blue-bg)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px" }}>
          <MessageSquare size={26} color="var(--blue)" />
        </div>
        <h1 className="font-display" style={{ fontSize:36,fontWeight:800,color:"var(--text-1)",marginBottom:10 }}>Get in Touch</h1>
        <p style={{ fontSize:16,color:"var(--text-2)",lineHeight:1.6 }}>
          Found a bug? Have a tool idea? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="card" style={{ padding:32 }}>
        <div style={{ display:"flex",flexDirection:"column",gap:18 }}>
          <div>
            <label className="label">Your Name</label>
            <input className="input" type="text" placeholder="Jane Smith" style={{ height:46 }} />
          </div>
          <div>
            <label className="label">Email Address</label>
            <input className="input" type="email" placeholder="jane@example.com" style={{ height:46 }} />
          </div>
          <div>
            <label className="label">Subject</label>
            <input className="input" type="text" placeholder="Bug report / Feature request / Other" style={{ height:46 }} />
          </div>
          <div>
            <label className="label">Message</label>
            <textarea className="input" placeholder="Tell us what is on your mind…" style={{ minHeight:130 }} />
          </div>
          <button className="btn btn-primary" style={{ padding:"13px",fontSize:15,borderRadius:12,width:"100%" }}>
            <Send size={15} /> Send Message
          </button>
        </div>
      </div>

      <div style={{ marginTop:28,display:"flex",alignItems:"center",gap:10,padding:"16px 20px",background:"var(--bg-subtle)",borderRadius:14,border:"1px solid var(--border)" }}>
        <Mail size={16} color="var(--text-3)" style={{ flexShrink:0 }} />
        <p style={{ fontSize:13,color:"var(--text-2)",margin:0 }}>
          Prefer email? Reach us at{" "}
          <a href="mailto:hello@toolbox.app" style={{ color:"var(--accent)",fontWeight:600 }}>hello@toolbox.app</a>
        </p>
      </div>
    </div>
  );
}
