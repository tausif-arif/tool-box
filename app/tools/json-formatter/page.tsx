import type { Metadata } from "next";
import JSONClient from "./client";

export const metadata: Metadata = {
  title: "Free JSON Formatter | ToolBox",
  description: "Format, beautify, minify, and validate JSON with syntax highlighting and instant error detection.",
};

export default function Page() {
  return <JSONClient />;
}
