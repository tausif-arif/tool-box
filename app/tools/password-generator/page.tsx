import type { Metadata } from "next";
import PasswordClient from "./client";

export const metadata: Metadata = {
  title: "Free Online Password Generator | ToolBox",
  description: "Create strong, secure passwords with custom length and character sets. Free password generator.",
};

export default function Page() {
  return <PasswordClient />;
}
