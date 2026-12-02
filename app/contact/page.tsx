import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Poste and Co, Khar (W), Mumbai. +91 98337 16611 · riddhika@posteandco.com",
};

export default function ContactPage() {
  return (
    <div className="pt-16 bg-forest">
      <Contact standalone />
    </div>
  );
}
