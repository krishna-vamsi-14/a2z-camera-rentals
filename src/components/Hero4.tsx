import { ArrowRight, Shield, Zap, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroCamera from "@/assets/hero-camera.jpg";

const Hero4 = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Sophisticated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Subtle Mesh Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/8 via-transparent to-transparent" />

        {/* Premium Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_50%,#000_60%,transparent_100%)] opacity-30" />

        {/* Floating Accent Lines */}
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-10 animate-slide-in-left">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 backdrop-blur-sm">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary tracking-wide">
                Professional Equipment Rental
              </span>
            </div>

            {/* Main Heading - Premium Typography */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl xl:text-7xl font-display font-bold tracking-tight leading-[1.1] text-foreground">
                Elevate Your
                <span className="block bg-gradient-to-br from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent mt-2">
                  Creativity
                </span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed font-normal">
                Premium cinema cameras and professional gear for creators who
                refuse to compromise. From indie films to commercial
                productions.
              </p>
            </div>

            {/* Premium Feature Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { icon: Zap, label: "Instant", sub: "Availability" },
                { icon: Shield, label: "Insured", sub: "Equipment" },
                { icon: Star, label: "Premium", sub: "Quality" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group relative p-5 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative space-y-2">
                    <item.icon className="w-6 h-6 text-primary" />
                    <div>
                      <div className="font-semibold text-foreground text-base">
                        {item.label}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <Link to="/products">
                <Button
                  size="lg"
                  className="group px-8 py-6 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  Explore Equipment
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
              </Link>

              <Link to="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="group px-8 py-6 text-base font-semibold border-2 border-border hover:border-primary rounded-xl hover:bg-primary/5 transition-all duration-300"
                >
                  Get in Touch
                </Button>
              </Link>
            </div>

            {/* Trust Metrics */}
            <div className="flex items-center gap-8 pt-8 flex-wrap">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/10 rounded-xl blur-xl" />
                <div className="relative space-y-1">
                  <div className="text-3xl font-bold text-foreground">500+</div>
                  <div className="text-xs text-muted-foreground font-medium">
                    Equipment Units
                  </div>
                </div>
              </div>
              <div className="w-px h-12 bg-border hidden sm:block" />
              <div className="relative">
                <div className="absolute inset-0 bg-primary/10 rounded-xl blur-xl" />
                <div className="relative space-y-1">
                  <div className="text-3xl font-bold text-foreground">5K+</div>
                  <div className="text-xs text-muted-foreground font-medium">
                    Happy Clients
                  </div>
                </div>
              </div>
              <div className="w-px h-12 bg-border hidden sm:block" />
              <div className="relative">
                <div className="absolute inset-0 bg-primary/10 rounded-xl blur-xl" />
                <div className="relative flex items-center gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-primary fill-primary" />
                      <span className="text-3xl font-bold text-foreground">
                        4.9
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground font-medium">
                      Avg Rating
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative lg:h-[750px] animate-slide-in-right">
            {/* Decorative Background Elements */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5 rounded-[2rem] blur-3xl animate-pulse-gentle" />

            {/* Main Image Container */}
            <div className="relative h-full group">
              {/* Premium Frame */}
              <div className="absolute -inset-2 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Image Wrapper */}
              <div className="relative h-full overflow-hidden rounded-[2rem] border-2 border-border/50 shadow-2xl bg-secondary/50 backdrop-blur-sm">
                <img
                  src={heroCamera}
                  alt="Premium Camera Equipment"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                />

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-transparent" />

                {/* Corner Accents - Subtle */}
                <div className="absolute top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-primary/30 rounded-tl-lg" />
                <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-primary/30 rounded-tr-lg" />
                <div className="absolute bottom-6 left-6 w-16 h-16 border-b-2 border-l-2 border-primary/30 rounded-bl-lg" />
                <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-primary/30 rounded-br-lg" />
              </div>

              {/* Floating Info Card - Top */}
              <div className="absolute -top-6 -left-6 bg-card/95 backdrop-blur-xl border-2 border-border rounded-2xl px-6 py-4 shadow-xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse-slow" />
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">
                      Status
                    </div>
                    <div className="text-sm font-bold text-foreground">
                      Available Now
                    </div>
                  </div>
                </div>
              </div>

              {/* Featured Product Card - Bottom Right */}
              <div className="absolute -bottom-6 -right-6 bg-card/95 backdrop-blur-xl border-2 border-primary/30 rounded-2xl px-8 py-6 shadow-2xl animate-float-delayed">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                      Featured
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-foreground mb-1">
                      SONY FX6
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                        ₹15K
                      </span>
                      <span className="text-sm text-muted-foreground font-medium">
                        /day
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <div className="flex -space-x-1">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-7 h-7 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-xs font-bold text-primary"
                        >
                          {i}
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      12 people booked this week
                    </span>
                  </div>
                </div>
              </div>

              {/* Trending Badge */}
              <div className="absolute top-1/3 -right-4 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground px-6 py-4 rounded-2xl shadow-lg animate-bounce-gentle">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="font-bold text-sm uppercase tracking-wide">
                    Trending
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full border-2 border-primary/20 blur-sm animate-spin-very-slow" />
            <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full border-2 border-primary/10 blur-sm animate-spin-reverse-slow" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-bounce-smooth">
        <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">
          Scroll to Explore
        </span>
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full p-1">
          <div className="w-1.5 h-3 bg-primary rounded-full mx-auto animate-scroll-down" />
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse-gentle {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-12px) rotate(1deg);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(-1deg);
          }
        }

        @keyframes bounce-gentle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes bounce-smooth {
          0%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(-10px);
          }
        }

        @keyframes scroll-down {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(20px);
            opacity: 0;
          }
        }

        @keyframes spin-very-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spin-reverse-slow {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }

        .animate-slide-in-left {
          animation: slide-in-left 1s ease-out;
        }

        .animate-slide-in-right {
          animation: slide-in-right 1s ease-out 0.2s both;
        }

        .animate-pulse-gentle {
          animation: pulse-gentle 4s ease-in-out infinite;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 5s ease-in-out infinite;
        }

        .animate-bounce-gentle {
          animation: bounce-gentle 3s ease-in-out infinite;
        }

        .animate-bounce-smooth {
          animation: bounce-smooth 2.5s ease-in-out infinite;
        }

        .animate-scroll-down {
          animation: scroll-down 1.8s ease-in-out infinite;
        }

        .animate-spin-very-slow {
          animation: spin-very-slow 25s linear infinite;
        }

        .animate-spin-reverse-slow {
          animation: spin-reverse-slow 20s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero4;
