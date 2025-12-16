"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E293B]/50 backdrop-blur-sm rounded-full border border-[#4DD0E1]/20 mb-8">
            <Sparkles className="w-4 h-4 text-[#4DD0E1]" aria-hidden="true" />
            <span className="text-[#9AA5B1] text-sm">Coming Soon</span>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl mb-6 text-[#E2E8F0] font-bold">
            Echo
          </h1>

          <p className="text-2xl md:text-3xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#4DD0E1] via-[#5C6BC0] to-[#FFB74D] font-semibold">
            A New Way to Reflect
          </p>

          <p className="text-xl md:text-2xl mb-12 text-[#9AA5B1]">
            Hear and be heard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button onClick={() => scrollToSection("waitlist")}>
              Join the Waitlist
            </Button>
            <Button variant="secondary" onClick={() => scrollToSection("features")}>
              Learn More
            </Button>
          </div>

          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative mx-auto max-w-sm"
          >
            <div className="relative">
              {/* Phone frame */}
              <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-[3rem] p-3 shadow-2xl border border-[#334155]/50">
                <div className="bg-[#13141f] rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                  {/* Notch */}
                  <div className="h-6 bg-[#0A0E27] rounded-b-2xl w-32 mx-auto" aria-hidden="true" />

                  {/* Mock app content */}
                  <div className="p-6 flex flex-col items-center justify-center h-full">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#4DD0E1]/20 to-[#5C6BC0]/20 flex items-center justify-center mb-6">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#4DD0E1] to-[#5C6BC0]" />
                    </div>
                    <div className="space-y-2 w-full" aria-hidden="true">
                      <div className="h-2 bg-[#334155] rounded-full w-3/4 mx-auto" />
                      <div className="h-2 bg-[#334155] rounded-full w-1/2 mx-auto" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Glow effect */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-[#4DD0E1]/20 to-[#5C6BC0]/20 rounded-[3rem] blur-2xl -z-10"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

