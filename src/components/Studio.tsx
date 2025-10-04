import studioImage from "@/assets/studio-space.jpg";

const Studio = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <div className="flex items-center space-x-4">
                <div className="h-0.5 w-16 bg-primary"></div>
                <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Create your vision in our fully equipped studio
                </p>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight">
                STUDIO SPACE
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed font-normal">
              At A2Z Camera Rental, we offer a spacious, professional studio
              space tailored for photographers, videographers, and creative
              professionals. Whether you're shooting a commercial, product
              photography, portrait sessions, or even a short film, our studio
              is designed to provide everything you need to bring your ideas to
              life.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    Professional Equipment
                  </h4>
                  <p className="text-muted-foreground">
                    Fully equipped with lighting systems and backdrops
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    Flexible Packages
                  </h4>
                  <p className="text-muted-foreground">
                    Hourly and daily rental options available
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    Spacious Environment
                  </h4>
                  <p className="text-muted-foreground">
                    Large shooting area with climate control
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-scale-in">
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <img
                src={studioImage}
                alt="Professional studio space"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-lg -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-lg -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Studio;
