import type { Metadata } from "next";
import CharacterClient from "./client";

export const metadata: Metadata = {
  title: "Free Character Counter | ToolBox",
  description: "Count characters and check against Twitter, Instagram, and LinkedIn character limits.",
};

export default function Page() {
  return <CharacterClient />;
}
