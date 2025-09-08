import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertNewsletterSchema, type InsertNewsletterSubscription } from "@shared/schema";

export default function Newsletter() {
  const { toast } = useToast();

  const form = useForm<InsertNewsletterSubscription>({
    resolver: zodResolver(insertNewsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  const newsletterMutation = useMutation({
    mutationFn: async (data: InsertNewsletterSubscription) => {
      const response = await apiRequest("POST", "/api/newsletter", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Successfully Subscribed!",
        description: "Thank you for subscribing! You'll receive our latest updates soon.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Subscription Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertNewsletterSubscription) => {
    newsletterMutation.mutate(data);
  };

  return (
    <section className="py-20 bg-gradient-to-r from-primary to-accent" data-testid="newsletter-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="text-newsletter-title">
            Stay Connected
          </h2>
          <p className="text-xl mb-8 opacity-90" data-testid="text-newsletter-subtitle">
            Subscribe to our newsletter for exclusive offers, new menu items, and coffee tips
          </p>
          
          <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-md mx-auto" data-testid="form-newsletter">
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 bg-white text-gray-900 placeholder-gray-500 border-0 focus:ring-4 focus:ring-white focus:ring-opacity-30"
                {...form.register("email")}
                data-testid="input-newsletter-email"
              />
              <Button
                type="submit"
                disabled={newsletterMutation.isPending}
                className="bg-white text-primary hover:bg-opacity-90 hover:scale-105 transition-all duration-300"
                data-testid="button-newsletter-subscribe"
              >
                {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
              </Button>
            </div>
            
            {form.formState.errors.email && (
              <p className="text-red-200 text-sm mt-2" data-testid="text-newsletter-error">
                {form.formState.errors.email.message}
              </p>
            )}
          </form>

          <p className="text-sm mt-6 opacity-75" data-testid="text-newsletter-privacy">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
