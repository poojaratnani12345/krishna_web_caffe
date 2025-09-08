import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function ContactInfo() {
  const contactDetails = [
    {
      icon: MapPin,
      title: "Address",
      content: (
        <>
          123 Coffee Street, Downtown District<br />
          Mumbai, Maharashtra 400001
        </>
      ),
      testId: "contact-address"
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+91 98765 43210",
      testId: "contact-phone"
    },
    {
      icon: Mail,
      title: "Email",
      content: "hello@krishnacaffe.com",
      testId: "contact-email"
    },
    {
      icon: Clock,
      title: "Opening Hours",
      content: (
        <>
          Monday - Friday: 7:00 AM - 10:00 PM<br />
          Saturday - Sunday: 8:00 AM - 11:00 PM
        </>
      ),
      testId: "contact-hours"
    },
  ];

  const socialLinks = [
    { platform: "Facebook", icon: "fab fa-facebook-f", testId: "link-contact-facebook" },
    { platform: "Instagram", icon: "fab fa-instagram", testId: "link-contact-instagram" },
    { platform: "Twitter", icon: "fab fa-twitter", testId: "link-contact-twitter" },
    { platform: "YouTube", icon: "fab fa-youtube", testId: "link-contact-youtube" },
  ];

  return (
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
                {contactDetails.map((detail, index) => {
                  const IconComponent = detail.icon;
                  return (
                    <motion.div 
                      key={detail.title}
                      className="flex items-start space-x-4"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      data-testid={detail.testId}
                    >
                      <IconComponent className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{detail.title}</h3>
                        <p className="text-muted-foreground">{detail.content}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div 
                className="mt-8 pt-6 border-t border-border"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
                <div className="flex space-x-4" data-testid="contact-social-links">
                  {socialLinks.map((social, index) => (
                    <motion.a 
                      key={social.platform}
                      href="#" 
                      className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-accent transition-colors duration-300"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 1 + index * 0.1 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      data-testid={social.testId}
                    >
                      <i className={social.icon}></i>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-card rounded-lg shadow-lg overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="h-96 bg-muted flex items-center justify-center" data-testid="contact-map-placeholder">
              <motion.div 
                className="text-center text-muted-foreground"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <MapPin className="h-16 w-16 mx-auto mb-4 text-primary" />
                <p className="text-lg font-semibold text-foreground">Interactive Map</p>
                <p className="text-sm">Google Maps integration would be implemented here</p>
                <p className="text-xs mt-2 opacity-75">Location: 123 Coffee Street, Mumbai</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
