"use client";
import { useState } from "react";
import { Search, Sparkles } from "lucide-react";
import ToolCard from "@/components/ToolCard";
import { tools } from "@/lib/tools";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const filtered = tools.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase()) ||
    t.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 20px 100px" }}>

      {/* Hero */}
      <section style={{ textAlign: "center", marginBottom: 56 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: "var(--accent-bg)", borderRadius: 99,
          padding: "6px 14px", marginBottom: 20,
        }}>
          <Sparkles size={13} color="var(--accent)" />
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)", letterSpacing: "0.05em" }}>
            {tools.length} FREE TOOLS
          </span>
        </div>

        <h1 className="font-display" style={{
          fontSize: "clamp(32px, 5vw, 56px)",
          fontWeight: 800, lineHeight: 1.15,
          color: "var(--text-1)", marginBottom: 16,
        }}>
          Everyday tools,<br />
          <span style={{ color: "var(--accent)" }}>free for everyone</span>
        </h1>

        <p style={{ fontSize: 17, color: "var(--text-2)", maxWidth: 440, margin: "0 auto 40px", lineHeight: 1.65 }}>
          Simple tools that just work. No sign up, no tracking — everything runs in your browser.
        </p>

        {/* Search */}
        <div style={{ maxWidth: 460, margin: "0 auto", position: "relative" }}>
          <Search size={17} color="var(--text-3)" style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)" }} />
          <input
            className="input"
            type="text"
            placeholder="Search tools…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: 46, height: 50, fontSize: 15, borderRadius: 99, background: "var(--bg-surface)" }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-3)", fontSize: 18, lineHeight: 1 }}
            >×</button>
          )}
        </div>
      </section>

      {/* Grid */}
      {search && (
        <p style={{ color: "var(--text-2)", fontSize: 14, marginBottom: 20 }}>
          {filtered.length} result{filtered.length !== 1 ? "s" : ""} for &quot;{search}&quot;
        </p>
      )}

      {filtered.length > 0 ? (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: 16,
        }}>
          {filtered.map((tool, i) => (
            <ToolCard key={tool.slug} tool={tool} index={i} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <p style={{ fontSize: 40, marginBottom: 16 }}>🔍</p>
          <p style={{ color: "var(--text-2)" }}>No tools found for &quot;{search}&quot;</p>
          <button className="btn btn-ghost" onClick={() => setSearch("")} style={{ marginTop: 12 }}>Clear search</button>
        </div>
      )}
    </div>
  );
}
