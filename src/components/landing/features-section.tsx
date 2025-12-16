"use client";

import { motion } from "framer-motion";
import { Heart, Shield, Users, Sparkles, type LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

const features: Feature[] = [
  {
    icon: Heart,
    title: "Authentic Connection",
    description: "Share emotions through voice, not text. Connect on a deeper level.",
    color: "#4DD0E1",
  },
  {
    icon: Shield,
    title: "Anonymous & Safe",
    description: "Your identity stays protected. Express yourself freely without judgment.",
    color: "#5C6BC0",
  },
  {
    icon: Users,
    title: "Matched by Emotion",
    description: "Connect with others who understand what you're feeling right now.",
    color: "#7E57C2",
  },
  {
    icon: Sparkles,
    title: "Reflect & Grow",
    description: "Track your emotional journey with AI-powered insights and patterns.",
    color: "#FFB74D",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-[#E2E8F0] font-bold">
            Why Echo?
          </h2>
          <p className="text-xl text-[#9AA5B1]">
            A safe space for emotional connection
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-[#1E293B]/30 backdrop-blur-sm rounded-3xl p-8 border border-[#334155]/30 hover:border-[#4DD0E1]/30 transition-all"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ backgroundColor: `${feature.color}20` }}
                aria-hidden="true"
              >
                <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
              </div>
              <h3 className="text-xl mb-3 text-[#E2E8F0] font-semibold">{feature.title}</h3>
              <p className="text-[#9AA5B1] leading-relaxed">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

