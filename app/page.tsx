import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Approach } from "@/components/sections/Approach";
import { Services } from "@/components/sections/Services";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { MoreWork } from "@/components/sections/MoreWork";
import { Edge } from "@/components/sections/Edge";
import { DesignThinking } from "@/components/sections/DesignThinking";
import { AIHuman } from "@/components/sections/AIHuman";
import { Process } from "@/components/sections/Process";
import { Founder } from "@/components/sections/Founder";
import { Clients } from "@/components/sections/Clients";
import { Contact } from "@/components/sections/Contact";
import { PostalRoute } from "@/components/layout/PostalRoute";

const stops = [
  { id: "top", label: "Mumbai" },
  { id: "about", label: "About" },
  { id: "services", label: "What we do" },
  { id: "work", label: "Work" },
  { id: "edge", label: "Our edge" },
  { id: "method", label: "Method" },
  { id: "process", label: "How we work" },
  { id: "founder", label: "Founder" },
  { id: "contact", label: "Write to us" },
];

export default function Home() {
  return (
    <>
      <PostalRoute stops={stops} />
      <Hero />
      <Intro />
      <Approach />
      <Services />
      <SelectedWork />
      <MoreWork />
      <Edge />
      <DesignThinking />
      <AIHuman />
      <Process />
      <Founder />
      <Clients />
      <Contact />
    </>
  );
}
