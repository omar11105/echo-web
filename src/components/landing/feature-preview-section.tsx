"use client";

import { motion } from "framer-motion";

interface FeaturePreview {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const featurePreviews: FeaturePreview[] = [
  {
    title: "Voice Recording",
    description: "Share your emotions through voice notes with emotion tags",
    image: "/Voice.svg",
    imageAlt: "Voice recording feature screen",
  },
  {
    title: "Emotional Matching",
    description: "Connect with others experiencing similar feelings",
    image: "/Connect.svg",
    imageAlt: "Emotional matching feature screen",
  },
  {
    title: "Reflection Journal",
    description: "Track patterns and insights from your emotional journey",
    image: "/Journal.svg",
    imageAlt: "Reflection journal feature screen",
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
                {/* Feature screenshot with clipped corners */}
                <div className="aspect-[9/16] mb-6 relative" style={{ borderRadius: "1rem" }}>
                  {/* Clipping wrapper to enforce rounded corners without changing size */}
                  <div
                    className="absolute inset-0 rounded-2xl overflow-hidden"
                    style={{
                      borderRadius: "1rem",
                      clipPath: "inset(0 round 1rem)",
                    }}
                  >
                    <img
                      src={feature.image}
                      alt={feature.imageAlt}
                      className="w-full h-full object-contain"
                    />
                  </div>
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

