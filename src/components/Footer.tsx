import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Youtube,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import logo from "@/assets/atoz-logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <img src={logo} alt="A2Z Camera Rentals" className="h-16 w-24" />
              {/* <div className="flex flex-col">
                <span className="text-xl font-display font-black text-foreground tracking-tight">
                  A2Z
                </span>
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                  Camera Rentals
                </span>
              </div> */}
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              At A2Z Camera Rentals, we're passionate about empowering
              photographers, videographers, and content creators by providing
              them with top-notch gear at affordable rates.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-display font-semibold text-foreground mb-4 tracking-tight">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["Home", "About", "Products", "Studio", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h3 className="text-lg font-display font-semibold text-foreground mb-4 tracking-tight">
              Company Info
            </h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <p className="text-muted-foreground text-sm">
                  Flat no: 102, Ala Enclave, House no :8-2-293/k/10, Srinagar
                  Colony, Kamalapur Colony, Hyderabad, Telangana 500073
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary" />
                <a
                  href="tel:+919703940606"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  +91 9703940606
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary" />
                <a
                  href="mailto:a2zcamerarentals@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  a2zcamerarentals@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-display font-semibold text-foreground mb-4 tracking-tight">
              Follow Us
            </h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
              >
                <Facebook className="w-5 h-5 text-foreground group-hover:text-primary-foreground" />
              </a>
              <a
                href="https://www.instagram.com/a2z_camera_rentals/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5 text-foreground group-hover:text-primary-foreground" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
              >
                <Youtube className="w-5 h-5 text-foreground group-hover:text-primary-foreground" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} A2Z Camera Rentals. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
