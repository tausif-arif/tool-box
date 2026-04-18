import type { Metadata } from "next";
import WordCounterClient from "./client";

export const metadata: Metadata = {
  title: "Free Word Counter | ToolBox",
  description: "Count words, characters, sentences and estimate reading time in real-time. Free online word counter.",
};

export default function WordCounterPage() {
  return <WordCounterClient />;
}
