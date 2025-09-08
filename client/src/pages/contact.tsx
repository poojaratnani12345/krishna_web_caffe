import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

export default function Contact() {
  return (
    <div className="min-h-screen" data-testid="page-contact">
      <Navigation />
      
      <main className="pt-20">
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="text-contact-title">
                Visit Us
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-subtitle">
                Find us in the heart of the city, where great coffee and warm hospitality await
              </p>
            </motion.div>

            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
              <motion.div 
                className="space-y-8"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="bg-card p-8 rounded-lg shadow-lg">
                  <h2 className="text-2xl font-serif font-bold text-foreground mb-6" data-testid="text-get-in-touch-title">
                    Get in Touch
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4" data-testid="contact-address">
                      <MapPin className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Address</h3>
                        <p className="text-muted-foreground">
                          123 Coffee Street, Downtown District<br />
                          Mumbai, Maharashtra 400001
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4" data-testid="contact-phone">
                      <Phone className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                        <p className="text-muted-foreground">+91 98765 43210</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4" data-testid="contact-email">
                      <Mail className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Email</h3>
                        <p className="text-muted-foreground">hello@krishnacaffe.com</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4" data-testid="contact-hours">
                      <Clock className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Opening Hours</h3>
                        <p className="text-muted-foreground">
                          Monday - Friday: 7:00 AM - 10:00 PM<br />
                          Saturday - Sunday: 8:00 AM - 11:00 PM
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border">
                    <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
                    <div className="flex space-x-4" data-testid="contact-social-links">
                      <a 
                        href="#" 
                        className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-accent transition-colors duration-300"
                        data-testid="link-contact-facebook"
                      >
                        <i className="fab fa-facebook-f"></i>
                      </a>
                      <a 
                        href="#" 
                        className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-accent transition-colors duration-300"
                        data-testid="link-contact-instagram"
                      >
                        <i className="fab fa-instagram"></i>
                      </a>
                      <a 
                        href="#" 
                        className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-accent transition-colors duration-300"
                        data-testid="link-contact-twitter"
                      >
                        <i className="fab fa-twitter"></i>
                      </a>
                      <a 
                        href="#" 
                        className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-accent transition-colors duration-300"
                        data-testid="link-contact-youtube"
                      >
                        <i className="fab fa-youtube"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="bg-card rounded-lg shadow-lg overflow-hidden"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="h-96 bg-muted flex items-center justify-center" data-testid="contact-map-placeholder">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="h-16 w-16 mx-auto mb-4" />
                    <p className="text-lg font-semibold">Interactive Map</p>
                    <p className="text-sm">Google Maps integration would be implemented here</p>
                    <p className="text-xs mt-2">Location: 123 Coffee Street, Mumbai</p>
                  </div>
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
