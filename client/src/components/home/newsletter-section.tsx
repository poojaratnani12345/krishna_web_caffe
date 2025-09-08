import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const newsletterMutation = useMutation({
    mutationFn: (data: { email: string }) =>
      apiRequest("POST", "/api/newsletter", data),
    onSuccess: () => {
      setShowSuccess(true);
      setEmail("");
      setTimeout(() => setShowSuccess(false), 5000);
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter"] });
      toast({
        title: "Success!",
        description: "Thank you for subscribing to our newsletter!",
      });
    },
    onError: (error: any) => {
      const message = error.message.includes("already subscribed")
        ? "This email is already subscribed to our newsletter."
        : "Failed to subscribe. Please try again.";
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      newsletterMutation.mutate({ email });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-primary to-accent">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center text-primary-foreground"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="newsletter-title">
            Stay Connected
          </h2>
          <p className="text-xl mb-8 opacity-90" data-testid="newsletter-subtitle">
            Subscribe to our newsletter for exclusive offers, new menu items, and coffee tips
          </p>

          <motion.form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            data-testid="newsletter-form"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-6 py-4 rounded-full border-0 bg-white text-gray-900 placeholder-gray-500 focus:ring-4 focus:ring-white focus:ring-opacity-30 transition-all duration-300"
                placeholder="Enter your email address"
                data-testid="newsletter-email"
              />
              <Button
                type="submit"
                disabled={newsletterMutation.isPending}
                className="bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 hover:scale-105 transition-all duration-300 disabled:opacity-50"
                data-testid="newsletter-submit"
              >
                {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
              </Button>
            </div>
          </motion.form>

          <AnimatePresence>
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mt-4 text-white bg-green-600 bg-opacity-20 rounded-lg p-4"
                data-testid="newsletter-success"
              >
                <CheckCircle className="inline mr-2 h-5 w-5" />
                Thank you for subscribing! You'll receive our latest updates soon.
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-sm mt-6 opacity-75" data-testid="newsletter-privacy">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
