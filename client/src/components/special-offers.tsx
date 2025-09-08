import { Percent, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SpecialOffers() {
  return (
    <section className="py-20 bg-secondary" data-testid="special-offers-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="text-special-offers-title">
            Special Offers
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-special-offers-subtitle">
            Limited time deals crafted just for you
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-8 text-primary-foreground hover-lift" data-testid="card-weekend-special">
            <div className="flex items-center mb-4">
              <Percent className="h-8 w-8 mr-4 animate-float" />
              <div>
                <h3 className="text-2xl font-bold" data-testid="text-weekend-special-title">Weekend Special</h3>
                <p className="text-lg opacity-90" data-testid="text-weekend-special-time">Every Saturday & Sunday</p>
              </div>
            </div>
            <p className="text-lg mb-4" data-testid="text-weekend-special-description">
              Get 20% off on all signature coffees and pastries
            </p>
            <Button 
              className="bg-white text-primary hover:bg-opacity-90 transition-all duration-300"
              data-testid="button-weekend-special-claim"
            >
              Claim Now
            </Button>
          </div>

          <div className="bg-gradient-to-r from-accent to-primary rounded-lg p-8 text-primary-foreground hover-lift" data-testid="card-happy-hour">
            <div className="flex items-center mb-4">
              <Gift className="h-8 w-8 mr-4 animate-float" style={{ animationDelay: "1s" }} />
              <div>
                <h3 className="text-2xl font-bold" data-testid="text-happy-hour-title">Happy Hour</h3>
                <p className="text-lg opacity-90" data-testid="text-happy-hour-time">3 PM - 6 PM Daily</p>
              </div>
            </div>
            <p className="text-lg mb-4" data-testid="text-happy-hour-description">
              Buy 2 coffees, get 1 dessert absolutely free
            </p>
            <Button 
              className="bg-white text-primary hover:bg-opacity-90 transition-all duration-300"
              data-testid="button-happy-hour-learn"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
