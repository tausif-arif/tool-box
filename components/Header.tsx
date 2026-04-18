"use client";
import Link from "next/link";
import { Sun, Moon, Wrench } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header style={{
      background: "var(--bg-surface)",
      position: "sticky", top: 0, zIndex: 50,
      backdropFilter: "blur(12px)",
    }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        padding: "0 20px", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36,
            background: "var(--accent)",
            borderRadius: 18,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Wrench size={18} color="#fff" strokeWidth={2.5} />
          </div>
          <span className="font-display" style={{ fontSize: 18, fontWeight: 700, color: "var(--text-1)" }}>
            ToolBox
          </span>
        </Link>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Link href="/about" className="btn btn-ghost" style={{ fontSize: 14, padding: "8px 14px" }}>About</Link>
          <Link href="/contact" className="btn btn-ghost" style={{ fontSize: 14, padding: "8px 14px" }}>Contact</Link>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="btn btn-ghost"
            style={{ padding: 9, borderRadius: 10, border: "1px solid var(--border)" }}
            aria-label="Toggle theme"
          >
            {theme === "light"
              ? <Moon size={18} color="var(--text-2)" />
              : <Sun size={18} color="var(--text-2)" />
            }
          </button>
        </div>
      </div>
    </header>
  );
}
