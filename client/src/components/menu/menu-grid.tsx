import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import type { MenuItem } from "@shared/schema";

type MenuCategory = "coffee" | "snacks" | "desserts";

export function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("coffee");
  const { toast } = useToast();

  const { data: menuItems, isLoading } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu"],
  });

  const categories = [
    { id: "coffee" as MenuCategory, name: "Coffee" },
    { id: "snacks" as MenuCategory, name: "Snacks" },
    { id: "desserts" as MenuCategory, name: "Desserts" },
  ];

  const filteredItems = menuItems?.filter(item => item.category === activeCategory) || [];

  const handleAddToCart = (item: MenuItem) => {
    toast({
      title: "Added to Cart",
      description: `${item.name} has been added to your cart.`,
    });
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="menu-title">
            Our Menu
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="menu-subtitle">
            Handcrafted beverages and artisanal treats made with love
          </p>
        </motion.div>

        {/* Menu Categories */}
        <div className="flex justify-center mb-12">
          <div className="bg-muted rounded-full p-1" data-testid="menu-category-tabs">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "ghost"}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === category.id 
                    ? "bg-primary text-primary-foreground" 
                    : "text-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
                onClick={() => setActiveCategory(category.id)}
                data-testid={`button-category-${category.id}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="menu-loading">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="w-full h-48" />
                <CardContent className="p-6 space-y-4">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <div className="flex justify-between items-center">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-10 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" 
            data-testid={`menu-items-${activeCategory}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover-lift" data-testid={`card-menu-item-${item.id}`}>
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-48 object-cover"
                    data-testid={`img-menu-item-${item.id}`}
                  />
                  <CardContent className="p-6">
                    <h3 className="text-xl font-serif font-bold text-foreground mb-2" data-testid={`text-menu-item-name-${item.id}`}>
                      {item.name}
                    </h3>
                    <p className="text-muted-foreground mb-4" data-testid={`text-menu-item-description-${item.id}`}>
                      {item.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-primary" data-testid={`text-menu-item-price-${item.id}`}>
                        ₹{item.price}
                      </span>
                      <Button 
                        onClick={() => handleAddToCart(item)}
                        className="bg-primary text-primary-foreground hover:bg-accent transition-colors duration-300"
                        data-testid={`button-add-to-cart-${item.id}`}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {!isLoading && filteredItems.length === 0 && (
          <div className="text-center py-12" data-testid="menu-empty-state">
            <p className="text-xl text-muted-foreground">No items available in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
