import type { Metadata } from "next";
import QRClient from "./client";

export const metadata: Metadata = {
  title: "Free QR Code Generator | ToolBox",
  description: "Turn any link or text into a QR code and download it instantly. Free online QR code generator.",
};

export default function Page() {
  return <QRClient />;
}
