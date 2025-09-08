import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import type { MenuItem } from "@shared/schema";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("coffee");
  const { toast } = useToast();

  const { data: menuItems, isLoading } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu"],
  });

  const categories = [
    { id: "coffee", name: "Coffee" },
    { id: "snacks", name: "Snacks" },
    { id: "desserts", name: "Desserts" },
  ];

  const filteredItems = menuItems?.filter(item => item.category === activeCategory) || [];

  const handleAddToCart = (item: MenuItem) => {
    toast({
      title: "Added to Cart",
      description: `${item.name} has been added to your cart.`,
    });
  };

  return (
    <section className="py-20 bg-background" data-testid="menu-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="text-menu-title">
            Our Menu
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-menu-subtitle">
            Handcrafted beverages and artisanal treats made with love
          </p>
        </div>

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
              <div key={i} className="bg-card rounded-lg shadow-lg overflow-hidden">
                <Skeleton className="w-full h-48" />
                <div className="p-6 space-y-4">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <div className="flex justify-between items-center">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-10 w-24" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid={`menu-items-${activeCategory}`}>
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                className="bg-card rounded-lg shadow-lg overflow-hidden hover-lift"
                data-testid={`card-menu-item-${item.id}`}
              >
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-48 object-cover"
                  data-testid={`img-menu-item-${item.id}`}
                />
                <div className="p-6">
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
                </div>
              </div>
            ))}
          </div>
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
