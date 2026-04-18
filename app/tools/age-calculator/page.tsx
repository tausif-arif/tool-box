import type { Metadata } from "next";
import AgeClient from "./client";

export const metadata: Metadata = {
  title: "Free Age Calculator | ToolBox",
  description: "Find your exact age in years, months, and days. See your next birthday countdown.",
};

export default function Page() {
  return <AgeClient />;
}
