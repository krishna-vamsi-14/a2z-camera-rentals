import cameraImage from "@/assets/camera-product.jpg";
import lensesImage from "@/assets/lenses-collection.jpg";
import actionImage from "@/assets/action-camera.jpg";
import gimbalImage from "@/assets/gimbal-stabilizer.jpg";
import droneImage from "@/assets/drone-equipment.jpg";
import monitorsImage from "@/assets/monitors-recorders.jpg";
import audioImage from "@/assets/audio-equipment.jpg";
import lightingImage from "@/assets/lighting-equipment.jpg";

const Collections = () => {
  const collections = [
    {
      title: "CAMERAS",
      description:
        "Capture high-quality images and videos with our selection of DSLR, mirrorless and cinema.",
      image: cameraImage,
    },
    {
      title: "LENSES",
      description:
        "Choose from a wide range of lenses to suit every need, from stunning portrait shots to ultra-wide landscapes.",
      image: lensesImage,
    },
    {
      title: "ACTION CAMERAS",
      description:
        "Capture your most extreme adventures. Perfect for sports, travel, and immersive video content.",
      image: actionImage,
    },
    {
      title: "STABILIZERS & GIMBALS",
      description:
        "Motorized gimbals and mechanical stabilizers. Perfect for smooth, cinematic shots during motion.",
      image: gimbalImage,
    },
    {
      title: "DRONES",
      description:
        "Aerial footage with our advanced drones. Perfect for filmmakers, photographers, and adventurers looking for stunning sky-high shots.",
      image: droneImage,
    },
    {
      title: "MONITORS & RECORDERS",
      description:
        "Your footage with clarity using external monitors and 4K recorders. Ideal for professional video production and real-time review.",
      image: monitorsImage,
    },
    {
      title: "AUDIO ACCESSORIES",
      description:
        "Need to complement your audio setup, from boom poles to recorders and cables. Ensures seamless audio capture in all environments.",
      image: audioImage,
    },
    {
      title: "LIGHTING EQUIPMENT",
      description:
        "Any shoot with our range of continuous lights, strobes, and accessories. Whether indoors or outdoors, control every light condition with ease.",
      image: lightingImage,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 space-y-4 animate-fade-in">
          <div className="flex items-center space-x-4">
            <div className="h-0.5 w-16 bg-primary"></div>
            <p className="text-sm uppercase tracking-wider text-muted-foreground">
              We offer an extensive selection of equipment, including:
            </p>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight">
            COLLECTIONS
          </h2>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collections.map((collection, index) => (
            <div
              key={collection.title}
              className="group relative overflow-hidden rounded-lg aspect-square bg-card animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <img
                src={collection.image}
                alt={collection.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 space-y-3">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                  {collection.title}
                </h3>
                <div className="h-1 w-16 bg-primary"></div>
                <p className="text-muted-foreground leading-relaxed">
                  {collection.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
