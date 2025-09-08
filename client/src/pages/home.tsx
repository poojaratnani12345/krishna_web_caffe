import { Navigation } from "@/components/layout/navigation";
import { HeroSection } from "@/components/home/hero-section";
import { SpecialOffers } from "@/components/home/special-offers";
import { MenuGrid } from "@/components/menu/menu-grid";
import { ReviewsCarousel } from "@/components/home/reviews-carousel";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

export default function Home() {
  return (
    <div className="min-h-screen" data-testid="page-home">
      <Navigation />
      
      <main>
        <HeroSection />
        <SpecialOffers />
        <MenuGrid />
        <ReviewsCarousel />
        <NewsletterSection />
      </main>
      
      <Footer />
      <ScrollToTop />
    </div>
  );
}
