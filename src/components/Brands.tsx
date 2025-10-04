import {
  Camera,
  Video,
  Aperture,
  Film,
  Clapperboard,
  Focus,
} from "lucide-react";

// Import brand logos
import canonLogo from "@/assets/logos/canon-logo.png";
import sonyLogo from "@/assets/logos/sony-logo.png";
import nikonLogo from "@/assets/logos/nikon-logo.png";
import zeissLogo from "@/assets/logos/Zeiss-logo.png";
import redLogo from "@/assets/logos/red-logo.png";
import arriLogo from "@/assets/logos/arri-logo.png";
import cookeLogo from "@/assets/logos/cooke-logo.png";

const Brands = () => {
  const brands = [
    {
      name: "Canon",
      logoImage: canonLogo,
      icon: Camera,
      description:
        "Canon offers high-quality options for both photography and videography.",
    },
    {
      name: "Sony",
      logoImage: sonyLogo,
      icon: Video,
      description:
        "Sony delivers cutting-edge features and excellent autofocus systems.",
    },
    {
      name: "Nikon",
      logoImage: nikonLogo,
      icon: Camera,
      description:
        "Nikon is known for its exceptional image quality and durability.",
    },
    {
      name: "Zeiss",
      logoImage: zeissLogo,
      icon: Aperture,
      description:
        "Zeiss is renowned for its precision-crafted lenses, providing sharpness.",
    },
    {
      name: "RED",
      logoImage: redLogo,
      icon: Film,
      description: "RED offers powerful tools for professional filmmakers.",
    },
    {
      name: "ARRI",
      logoImage: arriLogo,
      icon: Clapperboard,
      description:
        "Arri stands out with exceptional image quality, delivering cinematic visuals.",
    },
    {
      name: "Cooke",
      logoImage: cookeLogo,
      icon: Focus,
      description:
        "Cooke lenses are celebrated for their iconic 'Cooke Look,' offering warm tones.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight">
            PORTFOLIO
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-normal leading-relaxed">
            Our rental options feature leading brands known for their quality
            and reliability, ensuring that you always have the right tools at
            your fingertips. Discover the perfect camera for your next shoot,
            without the commitment of a purchase.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {brands.map((brand, index) => {
            const IconComponent = brand.icon;
            return (
              <div
                key={brand.name}
                className="group bg-card border border-border rounded-xl p-8 text-center hover:border-primary/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 animate-scale-in hover:bg-card/80 backdrop-blur-sm"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Brand Icon */}
                <div className="mb-4 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300">
                    <IconComponent className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>

                {/* Brand Logo */}
                <div className="mb-6 h-16 flex items-center justify-center">
                  <img
                    src={brand.logoImage}
                    alt={`${brand.name} logo`}
                    className="max-h-12 max-w-32 object-contain filter brightness-0 invert opacity-80 group-hover:opacity-100 group-hover:brightness-100 group-hover:invert-0 group-hover:scale-110 transition-all duration-500 ease-out"
                  />
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed font-normal group-hover:text-foreground/90 transition-colors duration-300">
                  {brand.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Brands;
