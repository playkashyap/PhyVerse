import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import FeatureCards from "@/components/feature-cards";
import WorldsGrid from "@/components/worlds-grid";
import ProjectileLab from "@/components/projectile-lab";
import OpenSourceCTA from "@/components/open-source-cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-background text-brand-text font-sans overflow-x-hidden selection:bg-brand-purple/20 selection:text-brand-purple">
      <Navbar />
      <main>
        <HeroSection />
        <FeatureCards />
        <WorldsGrid />
        <ProjectileLab />
        <OpenSourceCTA />
      </main>
      <Footer />
    </div>
  );
}
