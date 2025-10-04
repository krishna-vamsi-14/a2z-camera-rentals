import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import aboutHero from "@/assets/about-hero.jpg";
import teamImage from "@/assets/team-collaboration.jpg";
import { Target, Users, Shield, Lightbulb } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const About = () => {
  const values = [
    {
      icon: Users,
      title: "Customer Satisfaction",
      description:
        "We prioritize the needs of our customers, offering personalized recommendations and exceptional service at every step.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We stay up-to-date with the latest camera technology to ensure you have access to the best tools on the market.",
    },
    {
      icon: Shield,
      title: "Integrity",
      description:
        "Honest pricing, transparent rental terms, and reliable service are the cornerstones of our business.",
    },
    {
      icon: Target,
      title: "Accessibility",
      description:
        "Making professional equipment accessible to everyone, from hobbyists to industry professionals.",
    },
  ];

  const faqs = [
    {
      question: "What types of cameras and equipment do you offer for rent?",
      answer:
        "We offer a wide range of cameras, including DSLR, mirrorless, and cinema cameras. Additionally, we have lenses, lighting gear, tripods, stabilizers, drones, and other accessories to meet your photography and videography needs.",
    },
    {
      question: "How can I rent equipment from A2Z Camera Rental?",
      answer:
        "You can browse our catalog online, select the equipment you need, and complete the booking through our website. Alternatively, you can contact us directly via phone or visit our location. We'll guide you through the rental process and answer any questions.",
    },
    {
      question: "What documents do I need to rent equipment?",
      answer:
        "To rent equipment, you'll need a valid government-issued ID (such as a driver's license or passport) and proof of address. For high-value items, we may also require a security deposit or credit card authorization.",
    },
    {
      question: "How long can I rent equipment for?",
      answer:
        "We offer flexible rental periods ranging from daily to weekly and monthly options. Custom rental durations can be arranged based on your project needs. Contact us to discuss extended rental terms.",
    },
    {
      question: "Is there a deposit required for rentals?",
      answer:
        "Yes, a refundable security deposit is required for most equipment rentals. The deposit amount varies based on the value of the equipment. It will be returned to you once the equipment is returned in good condition.",
    },
    {
      question: "What if the equipment gets damaged during my rental period?",
      answer:
        "We understand accidents happen. Minor wear and tear is expected, but significant damage may result in repair charges. We recommend purchasing our optional insurance coverage for added protection against accidental damage.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={aboutHero}
            alt="Camera equipment"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center space-y-6 animate-fade-in-up">
          <div className="flex items-center justify-center space-x-4">
            <div className="h-0.5 w-16 bg-primary"></div>
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Your go-to camera rental
            </p>
            <div className="h-0.5 w-16 bg-primary"></div>
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-black text-foreground tracking-tight">
            ABOUT
          </h1>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            {/* Content */}
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-2">
                <div className="flex items-center space-x-4">
                  <span className="text-primary font-mono text-sm">/ 01</span>
                  <div className="h-0.5 w-12 bg-primary"></div>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight">
                  WHO WE ARE
                </h2>
                <p className="text-sm uppercase tracking-wider text-muted-foreground">
                  Your trusted partner for camera gear rentals
                </p>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                At A2Z Camera Rentals, we're passionate about empowering
                photographers, videographers, and content creators by providing
                them with top-notch gear at affordable rates. From hobbyists to
                professionals, we are dedicated to helping you achieve your
                creative vision with high-quality cameras, lenses, and
                accessories.
              </p>
            </div>

            {/* Image */}
            <div className="relative animate-scale-in">
              <div className="rounded-lg overflow-hidden shadow-2xl">
                <img
                  src={teamImage}
                  alt="Our team"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-primary/10 rounded-lg -z-10"></div>
              <div className="absolute -top-8 -right-8 w-48 h-48 bg-primary/5 rounded-lg -z-10"></div>
            </div>
          </div>

          {/* Mission, Community, Values Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Mission */}
            <div
              className="space-y-4 animate-fade-in"
              style={{ animationDelay: "0.1s" }}
            >
              <h3 className="text-2xl font-display font-bold text-primary tracking-tight">
                OUR MISSION
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  To provide high-quality camera equipment and exceptional
                  customer service, ensuring that every creative professional
                  has access to the tools they need to succeed.
                </p>
                <p>
                  We believe that creativity shouldn't be limited by budget or
                  equipment availability. That's why we offer a wide range of
                  rental options at competitive prices, with flexible terms to
                  suit projects of all sizes and types.
                </p>
              </div>
            </div>

            {/* Community */}
            <div
              className="space-y-4 animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              <h3 className="text-2xl font-display font-bold text-foreground tracking-tight">
                OUR COMMUNITY
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  At A2Z Camera Rentals, we're more than just a rental shop –
                  we're a community of creatives. We work closely with local
                  photographers, filmmakers, and content creators, offering
                  special workshops, events, and discounts to support the
                  artistic community.
                </p>
                <p>
                  Whether you're shooting a film, capturing a wedding, or
                  experimenting with new techniques, we're here to support you
                  with the right equipment and expert advice.
                </p>
              </div>
            </div>

            {/* Values Preview */}
            <div
              className="space-y-4 animate-fade-in"
              style={{ animationDelay: "0.3s" }}
            >
              <h3 className="text-2xl font-display font-bold text-foreground tracking-tight">
                OUR VALUES
              </h3>
              <p className="text-muted-foreground">
                Our core values guide everything we do, from customer service to
                equipment selection. We are committed to excellence, integrity,
                and innovation in every aspect of our business.
              </p>
            </div>
          </div>

          {/* Values Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-3">
                  {value.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-16 space-y-4 animate-fade-in">
            <div className="flex items-center space-x-4">
              <span className="text-primary font-mono text-sm">/ 02</span>
              <div className="h-0.5 w-12 bg-primary"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight">
              FAQ'S
            </h2>
            <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Frequently asked questions
            </p>
            <p className="text-lg text-muted-foreground max-w-3xl font-normal leading-relaxed">
              Get quick answers on camera rentals, equipment options, and
              booking policies at A2Z Camera Rental. Discover everything you
              need to make your shoot hassle-free and successful.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            className="space-y-4 animate-fade-in-up"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="px-6 py-5 text-left hover:no-underline hover:text-primary transition-colors">
                  <span className="font-medium text-foreground">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
