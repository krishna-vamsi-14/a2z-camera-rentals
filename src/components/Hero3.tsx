import { ArrowRight, Star, Award, CheckCircle2, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroCamera from "@/assets/hero-camera.jpg";

const Hero3 = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-black text-white overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0">
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-black z-10" />

        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_70%)] z-10" />

        {/* Animated Accent Lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-zinc-700 to-transparent opacity-50 animate-shimmer" />
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-zinc-700 to-transparent opacity-50 animate-shimmer-delayed" />

        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-[120px] animate-pulse-slower" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-left">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/20">
              <Award className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-medium text-amber-500 tracking-wide">
                PREMIUM TIER EQUIPMENT
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-6xl md:text-7xl xl:text-8xl font-display font-black tracking-tighter leading-[0.9]">
                <span className="block text-white">Cinematic</span>
                <span className="block bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                  Excellence
                </span>
                <span className="block text-zinc-400 text-5xl md:text-6xl xl:text-7xl mt-2">
                  Delivered
                </span>
              </h1>

              <p className="text-lg md:text-xl text-zinc-400 max-w-xl leading-relaxed font-light">
                Industry-leading cinema cameras and precision optics trusted by
                award-winning filmmakers. From ARRI to RED, your vision deserves
                the finest tools.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: CheckCircle2, text: "8K Cinema" },
                { icon: Zap, text: "Same Day Delivery" },
                { icon: Star, text: "Award Winning" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm"
                >
                  <item.icon className="w-4 h-4 text-amber-500" />
                  <span className="text-sm text-zinc-300">{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/products">
                <Button
                  size="lg"
                  className="group px-10 py-7 text-base font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black rounded-none border-0 shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:shadow-[0_0_60px_rgba(245,158,11,0.5)] transition-all duration-500"
                >
                  EXPLORE INVENTORY
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>

              <Link to="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="px-10 py-7 text-base font-semibold bg-transparent hover:bg-white/5 text-white border-2 border-zinc-700 hover:border-amber-500 rounded-none transition-all duration-300"
                >
                  CONTACT US
                </Button>
              </Link>
            </div>

            {/* Trust Bar */}
            <div className="flex items-center gap-8 pt-8 border-t border-zinc-800">
              <div>
                <div className="text-3xl font-bold text-white mb-1">500+</div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider">
                  Equipment Units
                </div>
              </div>
              <div className="w-px h-12 bg-zinc-800" />
              <div>
                <div className="text-3xl font-bold text-white mb-1">5,000+</div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider">
                  Productions
                </div>
              </div>
              <div className="w-px h-12 bg-zinc-800" />
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  <span className="text-3xl font-bold text-white">4.9</span>
                </div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider">
                  Client Rating
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative lg:h-[700px] animate-fade-in-right">
            {/* Main Image Container */}
            <div className="relative h-full group">
              {/* Decorative Border Frame */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/20 via-transparent to-amber-600/20 blur-xl" />
              <div className="absolute -inset-1 bg-gradient-to-br from-amber-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Image */}
              <div className="relative h-full overflow-hidden bg-zinc-900">
                <img
                  src={heroCamera}
                  alt="Premium Cinema Camera"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-amber-500/50" />
                <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-amber-500/50" />
                <div className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-amber-500/50" />
                <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-amber-500/50" />
              </div>

              {/* Floating Info Cards */}
              <div className="absolute top-8 -left-8 bg-black/80 backdrop-blur-md border border-zinc-800 px-6 py-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <div>
                    <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
                      Status
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Available Now
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-8 -right-8 bg-black/80 backdrop-blur-md border border-amber-500/30 px-6 py-4 animate-float-delayed">
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">
                  Featured
                </div>
                <div className="text-xl font-bold text-white mb-1">
                  ARRI ALEXA 35
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-amber-500">
                    ₹25K
                  </span>
                  <span className="text-sm text-zinc-400">/day</span>
                </div>
              </div>

              {/* Premium Badge */}
              <div className="absolute top-1/2 -translate-y-1/2 -right-6 bg-gradient-to-b from-amber-500 to-amber-600 text-black px-4 py-8 writing-mode-vertical rotate-180">
                <span className="text-xs font-bold tracking-[0.3em] uppercase">
                  PROFESSIONAL GRADE
                </span>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-8 right-1/4 w-32 h-32 border border-zinc-800 opacity-30 animate-spin-slow" />
            <div className="absolute -bottom-8 left-1/4 w-24 h-24 border border-zinc-800 opacity-30 animate-spin-slower" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-subtle">
        <span className="text-xs text-zinc-600 uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-zinc-700 to-transparent" />
      </div>

      {/* Custom Animations & Styles */}
      <style>{`
        @keyframes fade-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fade-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes shimmer {
          0%, 100% {
            opacity: 0.3;
            transform: translateY(-100%);
          }
          50% {
            opacity: 0.8;
            transform: translateY(100%);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }

        @keyframes pulse-slower {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.4;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spin-slower {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes bounce-subtle {
          0%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(-8px);
          }
        }

        .animate-fade-in-left {
          animation: fade-in-left 1s ease-out;
        }

        .animate-fade-in-right {
          animation: fade-in-right 1s ease-out 0.2s both;
        }

        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }

        .animate-shimmer-delayed {
          animation: shimmer 3s ease-in-out infinite 1.5s;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slower 6s ease-in-out infinite;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 4s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-spin-slower {
          animation: spin-slower 30s linear infinite;
        }

        .animate-bounce-subtle {
          animation: bounce-subtle 2s ease-in-out infinite;
        }

        .writing-mode-vertical {
          writing-mode: vertical-rl;
        }
      `}</style>
    </section>
  );
};

export default Hero3;
