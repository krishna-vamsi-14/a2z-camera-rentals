import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import studioHero from "@/assets/studio-hero.jpg";
import studioInterior from "@/assets/studio-interior.jpg";
import {
  Camera,
  Lightbulb,
  Image,
  Paintbrush,
  Sparkles,
  Thermometer,
  Wifi,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const StudioPage = () => {
  const features = [
    {
      icon: Camera,
      title: "VERSATILE SHOOTING AREAS",
      description:
        "Our studio offers multiple setups for diverse shooting needs, including portrait, product, and fashion photography.",
    },
    {
      icon: Lightbulb,
      title: "LIGHTING EQUIPMENT",
      description:
        "Full access to a wide range of lighting tools, including softboxes, strobes, continuous lights, and reflectors to perfect lighting.",
    },
    {
      icon: Image,
      title: "SEAMLESS BACKDROPS",
      description:
        "Choose from a variety of backdrop options including white, black, green screen, and more for complete flexibility in your shoot.",
    },
    {
      icon: Paintbrush,
      title: "PROPS AND SET DESIGN",
      description:
        "We provide an array of props and backdrops to your creative vision. Feel free to bring your own or request custom setups.",
    },
    {
      icon: Sparkles,
      title: "MAKEUP AREA",
      description:
        "Dedicated spaces for models or actors to prepare, with full-length mirrors, vanity lighting, and ample seating.",
    },
    {
      icon: Thermometer,
      title: "CLIMATE CONTROLLED",
      description:
        "Our studio is equipped with air conditioning and heating to keep your team comfortable throughout the shoot.",
    },
    {
      icon: Wifi,
      title: "HIGH-SPEED WI-FI",
      description:
        "Stay connected with high-speed internet access for real-time collaborations or live-streaming.",
    },
  ];

  const packages = [
    {
      title: "Hourly Rental",
      price: "₹2,500",
      duration: "per hour",
      features: [
        "Full studio access",
        "Basic lighting setup",
        "2 backdrop options",
        "Wi-Fi included",
      ],
    },
    {
      title: "Half Day",
      price: "₹12,000",
      duration: "4 hours",
      features: [
        "Complete lighting kit",
        "All backdrop options",
        "Props available",
        "Makeup area access",
        "Free parking",
      ],
      popular: true,
    },
    {
      title: "Full Day",
      price: "₹20,000",
      duration: "8 hours",
      features: [
        "Everything included",
        "Extended equipment",
        "Priority booking",
        "Dedicated support",
        "Refreshments provided",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={studioHero}
            alt="Studio space"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center space-y-6 animate-fade-in-up">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Create your vision in our fully equipped studio
          </p>
          <h1 className="text-6xl md:text-8xl font-display font-black text-foreground tracking-tight">
            STUDIO
          </h1>
        </div>
      </section>

      {/* Studio Space Overview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            {/* Image */}
            <div className="relative animate-scale-in order-2 lg:order-1">
              <div className="rounded-lg overflow-hidden shadow-2xl">
                <img
                  src={studioInterior}
                  alt="Studio interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-primary/10 rounded-lg -z-10"></div>
              <div className="absolute -top-8 -right-8 w-48 h-48 bg-primary/5 rounded-lg -z-10"></div>
            </div>

            {/* Content */}
            <div className="space-y-6 animate-fade-in order-1 lg:order-2">
              <div className="space-y-2">
                <h2 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight">
                  STUDIO SPACE
                </h2>
                <div className="h-1 w-20 bg-primary"></div>
                <p className="text-sm uppercase tracking-wider text-muted-foreground pt-2">
                  Create your vision in our fully equipped studio
                </p>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                At A2Z Camera Rental, we offer a spacious, professional studio
                space tailored for photographers, videographers, and creative
                professionals. Whether you're shooting a commercial, product
                photography, portrait sessions, or even a short film, our studio
                is designed to provide everything you need to bring your ideas
                to life.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">1500</div>
                  <div className="text-sm text-muted-foreground">
                    Sq Ft Space
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">15 Ft</div>
                  <div className="text-sm text-muted-foreground">
                    Ceiling Height
                  </div>
                </div>
              </div>

              <Button variant="hero" size="lg" className="mt-6">
                BOOK STUDIO NOW
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-16">
            <div className="text-center mb-12 space-y-4 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight">
                STUDIO FEATURES
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-normal leading-relaxed">
                Our studio is equipped with everything you need for a successful
                shoot
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="text-base font-semibold text-foreground mb-3 leading-tight">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight">
              STUDIO PACKAGES
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-normal leading-relaxed">
              Flexible rental options to suit your project needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={pkg.title}
                className={`relative bg-card border rounded-lg p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-scale-in ${
                  pkg.popular
                    ? "border-primary shadow-lg scale-105"
                    : "border-border hover:border-primary/50"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-semibold uppercase">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-display font-bold text-foreground mb-2 tracking-tight">
                    {pkg.title}
                  </h3>
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-4xl font-bold text-primary">
                      {pkg.price}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {pkg.duration}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={pkg.popular ? "hero" : "outline"}
                  className="w-full"
                  size="lg"
                >
                  BOOK NOW
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default StudioPage;
