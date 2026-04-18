import type { Metadata } from "next";
import Base64Client from "./client";

export const metadata: Metadata = {
  title: "Free Base64 Encoder & Decoder | ToolBox",
  description: "Encode text to Base64 or decode Base64 back to plain text. Free online tool.",
};

export default function Page() {
  return <Base64Client />;
}
