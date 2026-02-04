import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Youtube } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const certifications = [
  "PMP® Certification",
  "CSM® Certification",
  "AWS Solutions Architect",
  "Six Sigma Green Belt",
  "Data Science Bootcamp",
  "ITIL® 4 Foundation",
];

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <Link to="/" className="mb-6 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-xl font-bold text-primary-foreground">C</span>
              </div>
              <span className="text-xl font-bold">CertifyPro</span>
            </Link>
            <p className="mb-6 text-sm text-background/70">
              Empowering professionals worldwide with industry-leading certification training and career advancement programs.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 transition-colors hover:bg-primary"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Certifications */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Certifications</h3>
            <ul className="space-y-3">
              {certifications.map((cert) => (
                <li key={cert}>
                  <Link
                    to="/courses"
                    className="text-sm text-background/70 transition-colors hover:text-primary"
                  >
                    {cert}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm text-background/70">
                  123 Business Park, Suite 456<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <a
                  href="tel:+1-800-123-4567"
                  className="text-sm text-background/70 transition-colors hover:text-primary"
                >
                  +1 (800) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-primary" />
                <a
                  href="mailto:info@certifypro.com"
                  className="text-sm text-background/70 transition-colors hover:text-primary"
                >
                  info@certifypro.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-background/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-background/60">
              © {new Date().getFullYear()} CertifyPro. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="#" className="text-sm text-background/60 transition-colors hover:text-primary">
                Privacy Policy
              </Link>
              <Link to="#" className="text-sm text-background/60 transition-colors hover:text-primary">
                Terms of Service
              </Link>
              <Link to="#" className="text-sm text-background/60 transition-colors hover:text-primary">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
