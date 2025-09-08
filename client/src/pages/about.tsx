import { Heart, Leaf, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

export default function About() {
  return (
    <div className="min-h-screen" data-testid="page-about">
      <Navigation />
      
      <main className="pt-20">
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div 
                className="grid lg:grid-cols-2 gap-16 items-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="order-2 lg:order-1">
                  <img 
                    src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                    alt="Krishna Caffe interior ambiance" 
                    className="rounded-lg shadow-xl w-full h-auto"
                    data-testid="img-about-interior"
                  />
                </div>
                <div className="order-1 lg:order-2 space-y-6">
                  <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6" data-testid="text-about-title">
                    Our Story
                  </h1>
                  <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-about-paragraph-1">
                    Founded in 2018, Krishna Caffe was born from a simple dream - to create a space where community, culture, and exceptional coffee converge. Named after the divine patron of love and joy, our cafe embodies the spirit of bringing people together over perfectly crafted beverages.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-about-paragraph-2">
                    We source our beans directly from sustainable farms across India and beyond, ensuring every cup tells a story of quality, ethics, and passion. Our expert baristas are trained in the art of coffee craftsmanship, creating not just drinks, but experiences.
                  </p>
                  <div className="grid grid-cols-2 gap-8 mt-8">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-customers">5000+</div>
                      <div className="text-sm text-muted-foreground">Happy Customers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-varieties">50+</div>
                      <div className="text-sm text-muted-foreground">Coffee Varieties</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Mission & Values */}
              <motion.div 
                className="mt-20 grid md:grid-cols-3 gap-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="text-center bg-card p-8 rounded-lg hover-lift" data-testid="card-value-passion">
                  <Heart className="h-12 w-12 text-primary mb-4 mx-auto" />
                  <h3 className="text-xl font-serif font-bold text-foreground mb-4">Passion</h3>
                  <p className="text-muted-foreground">Every cup is crafted with love and dedication to perfection</p>
                </div>
                <div className="text-center bg-card p-8 rounded-lg hover-lift" data-testid="card-value-sustainability">
                  <Leaf className="h-12 w-12 text-primary mb-4 mx-auto" />
                  <h3 className="text-xl font-serif font-bold text-foreground mb-4">Sustainability</h3>
                  <p className="text-muted-foreground">Committed to ethical sourcing and environmental responsibility</p>
                </div>
                <div className="text-center bg-card p-8 rounded-lg hover-lift" data-testid="card-value-community">
                  <Users className="h-12 w-12 text-primary mb-4 mx-auto" />
                  <h3 className="text-xl font-serif font-bold text-foreground mb-4">Community</h3>
                  <p className="text-muted-foreground">Building connections one conversation at a time</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      <ScrollToTop />
    </div>
  );
}
