import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onBookTableClick: () => void;
}

export default function HeroSection({ onBookTableClick }: HeroSectionProps) {
  return (
    <section 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 parallax-bg"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-4" data-testid="text-hero-title">
            <span className="typewriter">Krishna Caffe</span>
          </h1>
          <p 
            className="text-xl md:text-2xl mb-8 font-light animate-slide-up" 
            style={{ animationDelay: "2s" }}
            data-testid="text-hero-tagline"
          >
            Where Every Sip Tells a Story
          </p>
          <p 
            className="text-lg md:text-xl mb-12 max-w-2xl mx-auto animate-slide-up" 
            style={{ animationDelay: "2.5s" }}
            data-testid="text-hero-description"
          >
            Experience the perfect blend of tradition and innovation in every cup. From dawn to dusk, we craft moments that matter.
          </p>
          <Button
            onClick={onBookTableClick}
            size="lg"
            className="bg-primary hover:bg-accent text-primary-foreground px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg animate-bounce-gentle"
            style={{ animationDelay: "3s" }}
            data-testid="button-book-table"
          >
            Book Your Table
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle">
        <ChevronDown className="text-white text-2xl" data-testid="icon-scroll-down" />
      </div>
    </section>
  );
}
