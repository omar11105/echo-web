"use client";

import { motion } from "framer-motion";
import { Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CommunitySection() {
  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#1E293B]/50 to-[#0F172A]/50 backdrop-blur-sm rounded-3xl p-12 border border-[#334155]/30 text-center"
        >
          <div
            className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4DD0E1]/20 to-[#5C6BC0]/20 flex items-center justify-center mx-auto mb-6"
            aria-hidden="true"
          >
            <Users className="w-8 h-8 text-[#4DD0E1]" />
          </div>

          <h2 className="text-3xl md:text-4xl mb-4 text-[#E2E8F0] font-bold">
            Help Shape Echo
          </h2>

          <p className="text-xl text-[#9AA5B1] mb-8 max-w-2xl mx-auto">
            Join our waitlist and participate in research surveys to influence what we build. Your
            voice matters in creating a platform for voices.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button onClick={scrollToWaitlist} className="inline-flex items-center gap-2">
              Sign Up for Early Access
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Button>
            <a
              href="https://form.typeform.com/to/hM2VJkTK"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="secondary" className="w-full sm:w-auto">
                Take the Research Survey
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

