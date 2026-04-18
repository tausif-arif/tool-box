import type { Metadata } from "next";
import ImageClient from "./client";

export const metadata: Metadata = {
  title: "Free Image Compressor | ToolBox",
  description: "Compress images right in your browser. Nothing is uploaded. Free, private, instant.",
};

export default function Page() {
  return <ImageClient />;
}
