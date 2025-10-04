import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-camera.jpg";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden overflow-x-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Professional camera at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-20 sm:py-32">
        <div className="max-w-3xl space-y-6 sm:space-y-8 animate-fade-in-up">
          {/* Top Label */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="h-0.5 w-12 sm:w-16 bg-primary"></div>
            <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Capture the moment with top-quality cameras
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display leading-tight sm:leading-[0.9] tracking-tight">
            <span className="font-bold bg-gradient-to-r from-foreground via-foreground/95 to-foreground/85 bg-clip-text text-transparent drop-shadow-lg">
              RENT FROM A2Z
            </span>
            <br />
            <span
              className="font-extrabold gradient-text-animated drop-shadow-2xl"
              style={{
                textShadow:
                  "0 0 30px rgba(255, 107, 53, 0.3), 0 0 60px rgba(255, 107, 53, 0.2)",
                filter: "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))",
              }}
            >
              CAMERA RENTALS!
            </span>
          </h1>

          {/* Quote Box */}
          <div className="bg-card/80 backdrop-blur-sm border-l-4 border-primary p-4 sm:p-6 rounded-r-lg shadow-lg">
            <div className="flex items-start space-x-2 sm:space-x-4">
              <span className="text-2xl sm:text-4xl text-primary font-serif">
                "
              </span>
              <p className="text-base sm:text-xl text-foreground/90 font-semibold tracking-wide">
                ALL ACCESSORIES AT AFFORDABLE RENTAL PRICES
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl font-normal">
            Unlock the perfect experience with our customizable rental packages
            designed to suit every need. Whether you're planning an event,
            product shoots, a weekend getaway, or an adventure, we offer a
            variety of options to fit your budget and preferences. Enjoy
            top-quality equipment, hassle-free service, and competitive pricing.
            Let us help you create unforgettable memories!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
            <Button
              variant="hero"
              size="lg"
              className="text-sm sm:text-base font-semibold px-6 sm:px-8 tracking-wide w-full sm:w-auto"
              onClick={() => navigate("/contact")}
            >
              BOOK YOUR GEAR NOW
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-sm sm:text-base font-medium px-6 sm:px-8 tracking-wide w-full sm:w-auto"
              onClick={() => navigate("/products")}
            >
              VIEW COLLECTION
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
