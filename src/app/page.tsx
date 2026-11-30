import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { HeroSection } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about";
import { FeaturesGridSection } from "@/components/home/features";
import { ServicesSection } from "@/components/home/services";
import { ProjectsSection } from "@/components/home/projects";
import { TestimonialsSection } from "@/components/home/testimonials";
import { BlogSection } from "@/components/home/blog";
import { CtaSection } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="w-full">
        <HeroSection />
        <AboutSection />
        <FeaturesGridSection />
        <ServicesSection />
        <ProjectsSection />
        <TestimonialsSection />
        <BlogSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
