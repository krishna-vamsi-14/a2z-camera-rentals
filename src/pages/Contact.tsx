import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import contactHero from "@/assets/contact-hero.jpg";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Name is required" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z
    .string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  subject: z
    .string()
    .trim()
    .max(200, { message: "Subject must be less than 200 characters" })
    .optional(),
  message: z
    .string()
    .trim()
    .min(1, { message: "Message is required" })
    .max(1000, { message: "Message must be less than 1000 characters" }),
});

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      // Validate form data
      const validatedData = contactSchema.parse(formData);

      // Encode data for WhatsApp
      const message = encodeURIComponent(
        `*New Contact Form Submission*\n\n` +
          `*Name:* ${validatedData.name}\n` +
          `*Email:* ${validatedData.email}\n` +
          `*Subject:* ${validatedData.subject || "N/A"}\n\n` +
          `*Message:*\n${validatedData.message}`
      );

      // Open WhatsApp with the message (replace with your number)
      window.open(`https://wa.me/919876543210?text=${message}`, "_blank");

      toast({
        title: "Message Sent!",
        description: "We'll get back to you as soon as possible.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content:
        "8-2-293/k/10, Srinagar Colony, Kamalapur Colony, Hyderabad, Telangana 500073",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+91 97039 40606",
      link: "tel:+919703940606",
    },
    {
      icon: Mail,
      title: "Email",
      content: "a2zcamerarentals@gmail.com",
      link: "mailto:a2zcamerarentals@gmail.com",
    },
  ];

  const socialLinks = [
    { icon: Facebook, link: "#", name: "Facebook" },
    { icon: Instagram, link: "#", name: "Instagram" },
    { icon: Youtube, link: "#", name: "Youtube" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={contactHero}
            alt="Contact us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center space-y-6 animate-fade-in-up">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Let's get in touch
          </p>
          <h1 className="text-6xl md:text-8xl font-display font-black text-foreground tracking-tight">
            CONTACT
          </h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Side - Info */}
            <div className="space-y-12 animate-fade-in">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-primary font-mono text-sm">/ 01</span>
                  <div className="h-0.5 w-12 bg-primary"></div>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight">
                  SAY HELLO
                </h2>
                <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Send us a message
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-lg font-normal">
                  At A2Z Camera Rentals, customer satisfaction is our top
                  priority. Whether you have questions about our gear, need help
                  with a reservation, or want expert advice on your next
                  project, feel free to reach out to us. We're always happy to
                  assist!
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={info.title}
                    className="group flex items-start space-x-4 p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition-all duration-300 animate-scale-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {info.title}
                      </h4>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{info.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-foreground">
                  Follow Us
                </h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.link}
                      className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
                      aria-label={social.name}
                    >
                      <social.icon className="w-5 h-5 text-foreground group-hover:text-primary-foreground transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Your Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className={`bg-card border-border focus:border-primary ${
                      errors.name ? "border-destructive" : ""
                    }`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Your Email <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`bg-card border-border focus:border-primary ${
                      errors.email ? "border-destructive" : ""
                    }`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`bg-card border-border focus:border-primary ${
                      errors.subject ? "border-destructive" : ""
                    }`}
                    placeholder="Equipment inquiry"
                  />
                  {errors.subject && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Your Message <span className="text-destructive">*</span>
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={`bg-card border-border focus:border-primary resize-none ${
                      errors.message ? "border-destructive" : ""
                    }`}
                    placeholder="Tell us about your project..."
                  />
                  {errors.message && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full md:w-auto"
                >
                  {isSubmitting ? (
                    "SENDING..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      SEND MESSAGE
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
