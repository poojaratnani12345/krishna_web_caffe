import { motion } from "framer-motion";
import { Percent, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SpecialOffers() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="offers-title">
            Special Offers
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="offers-subtitle">
            Limited time deals crafted just for you
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <motion.div
            className="bg-gradient-to-r from-primary to-accent rounded-lg p-8 text-primary-foreground hover-lift"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            data-testid="weekend-special-offer"
          >
            <div className="flex items-center mb-4">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
              >
                <Percent className="h-8 w-8 mr-4" />
              </motion.div>
              <div>
                <h3 className="text-2xl font-bold" data-testid="weekend-special-title">Weekend Special</h3>
                <p className="text-lg opacity-90" data-testid="weekend-special-time">Every Saturday & Sunday</p>
              </div>
            </div>
            <p className="text-lg mb-4" data-testid="weekend-special-description">
              Get 20% off on all signature coffees and pastries
            </p>
            <Button
              variant="secondary"
              className="bg-white text-primary px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-300"
              data-testid="claim-weekend-offer"
            >
              Claim Now
            </Button>
          </motion.div>

          <motion.div
            className="bg-gradient-to-r from-accent to-primary rounded-lg p-8 text-primary-foreground hover-lift"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            data-testid="happy-hour-offer"
          >
            <div className="flex items-center mb-4">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "loop", delay: 1 }}
              >
                <Gift className="h-8 w-8 mr-4" />
              </motion.div>
              <div>
                <h3 className="text-2xl font-bold" data-testid="happy-hour-title">Happy Hour</h3>
                <p className="text-lg opacity-90" data-testid="happy-hour-time">3 PM - 6 PM Daily</p>
              </div>
            </div>
            <p className="text-lg mb-4" data-testid="happy-hour-description">
              Buy 2 coffees, get 1 dessert absolutely free
            </p>
            <Button
              variant="secondary"
              className="bg-white text-primary px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-300"
              data-testid="learn-more-happy-hour"
            >
              Learn More
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
