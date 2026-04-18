import type { Metadata } from "next";
import ContactForm from "./form";

export const metadata: Metadata = {
  title: "Contact | ToolBox",
  description: "Get in touch with the ToolBox team for feedback, bug reports, or tool suggestions.",
};

export default function ContactPage() {
  return <ContactForm />;
}
