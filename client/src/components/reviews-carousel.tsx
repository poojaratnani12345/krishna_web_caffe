import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Review } from "@shared/schema";

export default function ReviewsCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const { data: reviews, isLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });

  const totalSlides = reviews?.length || 0;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-play carousel
  useEffect(() => {
    if (totalSlides > 0) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [totalSlides]);

  if (isLoading) {
    return (
      <section className="py-20 bg-secondary" data-testid="reviews-loading">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Skeleton className="h-12 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="max-w-4xl mx-auto">
            <Skeleton className="h-64 w-full rounded-lg" />
          </div>
        </div>
      </section>
    );
  }

  if (!reviews || reviews.length === 0) {
    return (
      <section className="py-20 bg-secondary" data-testid="reviews-empty">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Customer Reviews
            </h2>
            <p className="text-xl text-muted-foreground">No reviews available at the moment.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-secondary" data-testid="reviews-carousel-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="text-reviews-title">
            What Our Customers Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-reviews-subtitle">
            Real experiences from real coffee lovers
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden" data-testid="reviews-carousel">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              data-testid="reviews-container"
            >
              {reviews.map((review, index) => (
                <div key={review.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-card rounded-lg p-8 text-center shadow-lg" data-testid={`review-card-${index}`}>
                    <div className="flex justify-center mb-4">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-lg text-muted-foreground mb-6 italic leading-relaxed" data-testid={`text-review-content-${index}`}>
                      "{review.review}"
                    </p>
                    <div className="flex items-center justify-center">
                      {review.avatar && (
                        <img 
                          src={review.avatar} 
                          alt={`${review.name} testimonial`}
                          className="w-12 h-12 rounded-full mr-4"
                          data-testid={`img-review-avatar-${index}`}
                        />
                      )}
                      <div>
                        <div className="font-semibold text-foreground" data-testid={`text-review-name-${index}`}>
                          {review.name}
                        </div>
                        {review.role && (
                          <div className="text-sm text-muted-foreground" data-testid={`text-review-role-${index}`}>
                            {review.role}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-primary text-primary-foreground hover:bg-accent"
              onClick={prevSlide}
              data-testid="button-review-prev"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-primary text-primary-foreground hover:bg-accent"
              onClick={nextSlide}
              data-testid="button-review-next"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2" data-testid="review-indicators">
            {reviews.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentSlide ? "bg-primary" : "bg-muted"
                }`}
                onClick={() => goToSlide(index)}
                data-testid={`button-review-indicator-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
