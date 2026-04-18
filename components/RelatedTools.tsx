import Link from "next/link";
import * as Icons from "lucide-react";
import type { Tool } from "@/lib/tools";

export default function RelatedTools({ tools }: { tools: Tool[] }) {
  return (
    <section style={{ marginTop: 56 }}>
      <p className="label">More Tools</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
        {tools.map((tool) => {
          const Icon = (Icons as unknown as Record<string, React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>>)[tool.icon];
          return (
            <Link key={tool.slug} href={`/tools/${tool.slug}`} style={{ textDecoration: "none" }}>
              <div className="card" style={{ padding: "14px 18px", display: "flex", gap: 14, alignItems: "center" }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: tool.bgColor, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {Icon && <Icon size={18} color={tool.color} strokeWidth={2} />}
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)" }}>{tool.name}</p>
                  <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{tool.shortDesc}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
