import Link from "next/link";
import * as Icons from "lucide-react";
import type { Tool } from "@/lib/tools";

export default function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  const Icon = (Icons as unknown as Record<string, React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>>)[tool.icon];

  return (
    <Link href={`/tools/${tool.slug}`} style={{ textDecoration: "none" }}>
      <div
        className="card"
        style={{
          padding: "24px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          animationDelay: `${index * 40}ms`,
          animationFillMode: "both",
        }}
      >
        {/* Icon + Category */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{
            width: 48, height: 48,
            borderRadius: 14,
            background: tool.bgColor,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {Icon && <Icon size={22} color={tool.color} strokeWidth={2} />}
          </div>
          <span className="tag" style={{ background: tool.bgColor, color: tool.color }}>
            {tool.category}
          </span>
        </div>

        {/* Text */}
        <div style={{ flex: 1 }}>
          <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)", marginBottom: 6 }}>
            {tool.name}
          </h3>
          <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.55 }}>
            {tool.description}
          </p>
        </div>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, color: tool.color, fontSize: 13, fontWeight: 600 }}>
          Open tool
          <Icons.ArrowRight size={14} strokeWidth={2.5} />
        </div>
      </div>
    </Link>
  );
}
