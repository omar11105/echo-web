"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const openSurvey = () => {
    window.open("https://form.typeform.com/to/hM2VJkTK", "_blank", "noopener,noreferrer");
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

          <div className="flex flex-col items-center gap-4 mb-16 w-full sm:max-w-3xl mx-auto">
            <Button
              onClick={() => scrollToSection("waitlist")}
              className="w-full sm:w-auto min-w-[200px]"
            >
              Join the Waitlist
            </Button>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
              <Button
                variant="secondary"
                onClick={() => scrollToSection("features")}
                className="w-full sm:w-auto min-w-[170px]"
              >
                Learn More
              </Button>
              <Button
                variant="secondary"
                onClick={openSurvey}
                className="w-full sm:w-auto min-w-[170px]"
              >
                Survey
              </Button>
            </div>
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
                <div className="bg-[#13141f] rounded-[2.5rem] overflow-hidden aspect-[9/19] relative">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 bg-[#0A0E27] rounded-b-2xl w-32 z-10" aria-hidden="true" />

                  {/* Mock app content */}
                  <img
                    src="/Landing.svg"
                    alt="Echo landing screen"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: "center bottom", transform: "scale(1.05)" }}
                  />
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

