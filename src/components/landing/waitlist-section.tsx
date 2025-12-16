"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="waitlist" className="py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-[#E2E8F0] font-bold">
            Notify Me at Launch
          </h2>
          <p className="text-xl text-[#9AA5B1] mb-8">
            Be the first to know when Echo goes live
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-1 relative">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                aria-label="Email address"
                className="w-full pl-12 pr-4 py-4 bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-full text-[#E2E8F0] placeholder-[#64748B] focus:outline-none focus:border-[#4DD0E1]/50 transition-all"
              />
            </div>

            <Button type="submit" disabled={submitted} className="whitespace-nowrap">
              {submitted ? (
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" aria-hidden="true" />
                  Joined!
                </span>
              ) : (
                "Join Waitlist"
              )}
            </Button>
          </form>

          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-[#4DD0E1]"
              role="status"
              aria-live="polite"
            >
              Thanks for joining! We'll be in touch soon.
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

