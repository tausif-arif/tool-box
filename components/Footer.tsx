import Link from "next/link";
import { Wrench, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      background: "var(--bg-surface)",
      padding: "40px 20px",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "space-between", marginBottom: 32 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{ width: 30, height: 30, background: "var(--accent)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Wrench size={15} color="#fff" strokeWidth={2.5} />
              </div>
              <span className="font-display" style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>ToolBox</span>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-2)", maxWidth: 260, lineHeight: 1.6 }}>
              Free, simple tools for everyday tasks. Everything runs in your browser — your data stays with you.
            </p>
          </div>

          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 12 }}>Tools</p>
              {["word-counter","password-generator","json-formatter","qr-code-generator","color-picker"].map(slug => (
                <div key={slug} style={{ marginBottom: 8 }}>
                  <Link href={`/tools/${slug}`} style={{ fontSize: 13, color: "var(--text-2)", textDecoration: "none" }}>
                    {slug.split("-").map(w => w[0].toUpperCase()+w.slice(1)).join(" ")}
                  </Link>
                </div>
              ))}
            </div>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 12 }}>Info</p>
              {[["About","/about"],["Contact","/contact"],["Privacy","/privacy"]].map(([n,h]) => (
                <div key={h} style={{ marginBottom: 8 }}>
                  <Link href={h} style={{ fontSize: 13, color: "var(--text-2)", textDecoration: "none" }}>{n}</Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: "var(--text-3)" }}>© {new Date().getFullYear()} ToolBox. All rights reserved.</p>
          <p style={{ fontSize: 12, color: "var(--text-3)", display: "flex", alignItems: "center", gap: 4 }}>
            Made with <Heart size={12} color="var(--red)" fill="var(--red)" /> for everyone
          </p>
        </div>
      </div>
    </footer>
  );
}
