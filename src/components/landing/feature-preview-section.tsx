"use client";

import { motion } from "framer-motion";

interface FeaturePreview {
  title: string;
  description: string;
}

const featurePreviews: FeaturePreview[] = [
  {
    title: "Voice Recording",
    description: "Share your emotions through voice notes with emotion tags",
  },
  {
    title: "Emotional Matching",
    description: "Connect with others experiencing similar feelings",
  },
  {
    title: "Reflection Journal",
    description: "Track patterns and insights from your emotional journey",
  },
];

export function FeaturePreviewSection() {
  return (
    <section className="py-20 px-6 bg-[#0A0E27]/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-[#E2E8F0] font-bold">
            Feature Concepts
          </h2>
          <p className="text-xl text-[#9AA5B1]">
            Early designs — we're building in the open
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featurePreviews.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-[#1E293B]/30 backdrop-blur-sm rounded-3xl p-6 border border-[#334155]/30 hover:border-[#4DD0E1]/30 transition-all overflow-hidden">
                {/* Mock screenshot placeholder */}
                <div className="bg-gradient-to-br from-[#0A0E27] to-[#1A1F3A] rounded-2xl aspect-[9/16] mb-6 flex items-center justify-center border border-[#334155]/30 relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-[#4DD0E1]/5 to-[#5C6BC0]/5"
                    aria-hidden="true"
                  />
                  <span className="text-[#64748B] relative z-10">Feature Concept</span>

                  {/* Subtle mockup elements */}
                  <div
                    className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#334155] rounded-full"
                    aria-hidden="true"
                  />
                </div>

                <div className="px-2">
                  <h3 className="text-xl mb-2 text-[#E2E8F0] font-semibold">{feature.title}</h3>
                  <p className="text-[#9AA5B1]">{feature.description}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

