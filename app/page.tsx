
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/Testimonials";
import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black selection:bg-fuchsia-400 selection:text-black">
      <Hero/>
      <Testimonials />
    </main>
  );
}