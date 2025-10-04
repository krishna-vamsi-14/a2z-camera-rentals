import { useState, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Review {
  id: number;
  name: string;
  role: string;
  company: string;
  rating: number;
  review: string;
  image: string;
  project: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Director of Photography",
    company: "Luminous Films",
    rating: 5,
    review:
      "A2Z Camera Rentals has been our go-to partner for three years. Their ARRI Alexa packages are always in pristine condition, and the team's technical knowledge is exceptional. They've never let us down, even on last-minute bookings.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    project: "Commercial Production",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Independent Filmmaker",
    company: "Framelight Productions",
    rating: 5,
    review:
      "The quality of equipment and service is unmatched. I've used their Sony FX6 for multiple projects, and it's always delivered stunning results. The team is incredibly helpful with technical support and recommendations.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    project: "Documentary Film",
  },
  {
    id: 3,
    name: "Arjun Menon",
    role: "Creative Director",
    company: "Pixel Perfect Studios",
    rating: 5,
    review:
      "Professional, reliable, and affordable. We've rented everything from cameras to lighting setups for our music videos. The rental process is seamless, and the equipment arrives exactly as described. Highly recommended!",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    project: "Music Video Production",
  },
  {
    id: 4,
    name: "Sneha Patel",
    role: "Wedding Cinematographer",
    company: "Eternal Moments",
    rating: 5,
    review:
      "A2Z has elevated the quality of our wedding films significantly. Their Sony cameras and premium lenses capture the most beautiful moments. The customer service is outstanding - they truly care about our success.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    project: "Wedding Cinematography",
  },
  {
    id: 5,
    name: "Vikram Singh",
    role: "Content Creator",
    company: "Digital Craft Media",
    rating: 5,
    review:
      "As a content creator, having access to high-end gear without the massive investment is a game-changer. A2Z offers competitive rates and equipment that makes our content stand out. The booking system is super convenient.",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    project: "Digital Content Creation",
  },
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
    setIsAutoPlaying(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="pb-24 bg-gradient-to-b from-background via-secondary/20 to-background relative overflow-hidden overflow-x-hidden w-full">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wide">
              Client Testimonials
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground tracking-tight">
            Trusted by Creative
            <span className="block bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Professionals
            </span>
          </h2>

          <p className="text-base text-muted-foreground">
            See what filmmakers and content creators say about our service
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Main Review Card */}
          <div className="relative min-h-[400px] md:min-h-[500px]">
            {reviews.map((review, index) => (
              <div
                key={review.id}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === currentIndex
                    ? "opacity-100 scale-100 z-10"
                    : "opacity-0 scale-95 pointer-events-none"
                }`}
              >
                <div className="bg-card border-2 border-border rounded-3xl p-8 md:p-12 shadow-xl hover:shadow-2xl transition-shadow duration-500 backdrop-blur-sm">
                  {/* Quote Icon */}
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                    <Quote className="w-6 h-6 text-primary-foreground" />
                  </div>

                  <div className="grid md:grid-cols-[auto_1fr] gap-8 items-start">
                    {/* User Info Section */}
                    <div className="flex flex-col items-center md:items-start space-y-4 md:w-48">
                      {/* Avatar */}
                      <div className="relative">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-primary/20 shadow-lg">
                          <img
                            src={review.image}
                            alt={review.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {/* Rating Badge */}
                        <div className="absolute -bottom-3 -right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm font-bold">
                            {review.rating}.0
                          </span>
                        </div>
                      </div>

                      {/* User Details */}
                      <div className="text-center md:text-left space-y-1">
                        <h3 className="text-lg font-bold text-foreground">
                          {review.name}
                        </h3>
                        <p className="text-xs font-medium text-primary">
                          {review.role}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {review.company}
                        </p>
                      </div>

                      {/* Project Tag */}
                      <div className="px-4 py-2 rounded-full bg-secondary border border-border">
                        <p className="text-xs font-semibold text-foreground uppercase tracking-wide">
                          {review.project}
                        </p>
                      </div>
                    </div>

                    {/* Review Content */}
                    <div className="space-y-6">
                      {/* Star Rating */}
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 text-primary fill-primary"
                          />
                        ))}
                      </div>

                      {/* Review Text */}
                      <blockquote className="text-base md:text-lg font-medium text-foreground leading-relaxed">
                        "{review.review}"
                      </blockquote>

                      {/* Verified Badge */}
                      <div className="flex items-center gap-2 pt-4">
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <svg
                            className="w-3 h-3 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span className="text-sm font-medium text-muted-foreground">
                          Verified Client
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 w-full max-w-full mt-[-100px]">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="w-12 h-12 rounded-full border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentIndex
                      ? "w-12 h-3 bg-primary"
                      : "w-3 h-3 bg-border hover:bg-primary/50"
                  }`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="w-12 h-12 rounded-full border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16 pt-10 border-t border-border">
          {[
            { number: "500+", label: "Happy Clients" },
            { number: "4.9/5", label: "Average Rating" },
            { number: "100+", label: "Projects Completed" },
            { number: "99%", label: "Satisfaction Rate" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center space-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Reviews;
