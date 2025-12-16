import { BackgroundShapes } from "@/components/landing/background-shapes";
import { DemoToggleButton } from "@/components/landing/demo-toggle-button";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { FeaturePreviewSection } from "@/components/landing/feature-preview-section";
import { CommunitySection } from "@/components/landing/community-section";
import { WaitlistSection } from "@/components/landing/waitlist-section";
import { Footer } from "@/components/landing/footer";

interface MarketingLandingPageProps {
  onViewDemo?: () => void;
}

export default function MarketingLandingPage({ onViewDemo }: MarketingLandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0E27] via-[#1A1F3A] to-[#0F172A]">
      <BackgroundShapes />
      <DemoToggleButton onViewDemo={onViewDemo} />

      <div className="relative z-10">
        <HeroSection />
        <FeaturesSection />
        <FeaturePreviewSection />
        <CommunitySection />
        <WaitlistSection />
        <Footer />
      </div>
    </div>
  );
}
