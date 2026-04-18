import type { Metadata } from "next";
import ColorClient from "./client";

export const metadata: Metadata = {
  title: "Free Color Picker | ToolBox",
  description: "Pick any color and instantly get HEX, RGB, and HSL values with one-click copy.",
};

export default function Page() {
  return <ColorClient />;
}
