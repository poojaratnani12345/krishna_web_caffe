import { Heart, Leaf, Users } from "lucide-react";
import { motion } from "framer-motion";

export function AboutContent() {
  const stats = [
    { value: "5000+", label: "Happy Customers" },
    { value: "50+", label: "Coffee Varieties" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion",
      description: "Every cup is crafted with love and dedication to perfection",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Committed to ethical sourcing and environmental responsibility",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building connections one conversation at a time",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="grid lg:grid-cols-2 gap-16 items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="order-2 lg:order-1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Krishna Caffe interior ambiance showing cozy seating and warm lighting" 
                className="rounded-lg shadow-xl w-full h-auto hover-lift"
                data-testid="img-about-interior"
              />
            </motion.div>
            
            <motion.div 
              className="order-1 lg:order-2 space-y-6"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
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
                {stats.map((stat, index) => (
                  <motion.div 
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  >
                    <div 
                      className="text-3xl font-bold text-primary mb-2" 
                      data-testid={`text-stat-${stat.label.toLowerCase().replace(' ', '-')}`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Mission & Values */}
          <motion.div 
            className="mt-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4" data-testid="text-values-title">
                Our Values
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <motion.div 
                    key={value.title}
                    className="text-center bg-card p-8 rounded-lg hover-lift"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    data-testid={`card-value-${value.title.toLowerCase()}`}
                  >
                    <IconComponent className="h-12 w-12 text-primary mb-4 mx-auto" />
                    <h3 className="text-xl font-serif font-bold text-foreground mb-4">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
