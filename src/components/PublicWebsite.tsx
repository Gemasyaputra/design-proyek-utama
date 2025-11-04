import { PublicNavbar } from "./PublicNavbar";
import { HeroSection } from "./HeroSection";
import { ServicesSection } from "./ServicesSection";
import { ArticlesSection } from "./ArticlesSection";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { PublicFooter } from "./PublicFooter";

interface PublicWebsiteProps {
  onLoginClick: () => void;
}

export function PublicWebsite({ onLoginClick }: PublicWebsiteProps) {
  return (
    <div className="min-h-screen">
      <PublicNavbar onLoginClick={onLoginClick} />
      <HeroSection />
      <ServicesSection />
      <ArticlesSection />
      <AboutSection />
      <ContactSection />
      <PublicFooter />
    </div>
  );
}