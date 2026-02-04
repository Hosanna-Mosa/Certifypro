import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { LeadForm } from "@/components/forms/LeadForm";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+1 (800) 123-4567", "+1 (800) 765-4321"],
    action: "tel:+1-800-123-4567"
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@certifypro.com", "support@certifypro.com"],
    action: "mailto:info@certifypro.com"
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["123 Business Park, Suite 456", "New York, NY 10001"],
    action: null
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon - Fri: 9AM - 6PM EST", "Sat - Sun: 10AM - 4PM EST"],
    action: null
  }
];

export default function Contact() {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
              Get In Touch
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-primary-foreground/80">
              Have questions about our certification programs? We're here to help you 
              find the perfect path for your career growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              Request a Free Consultation
            </h2>
            <p className="mb-8 text-muted-foreground">
              Fill out the form below and our career advisors will get back to you 
              within 24 hours with personalized recommendations.
            </p>
            <LeadForm />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              Contact Information
            </h2>
            <p className="mb-8 text-muted-foreground">
              Reach out to us through any of the following channels. 
              We're available to assist you with all your queries.
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="rounded-xl bg-card p-6 card-shadow"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">{item.title}</h3>
                  {item.details.map((detail, i) => (
                    item.action ? (
                      <a
                        key={i}
                        href={item.action}
                        className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {detail}
                      </a>
                    ) : (
                      <p key={i} className="text-sm text-muted-foreground">{detail}</p>
                    )
                  ))}
                </motion.div>
              ))}
            </div>

            {/* WhatsApp Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="mt-8"
            >
              <a
                href="https://wa.me/18001234567"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="success" size="lg" className="w-full sm:w-auto">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chat on WhatsApp
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Map Placeholder */}
      <section className="h-80 bg-muted">
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <MapPin className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
            <p className="text-muted-foreground">Map Integration Placeholder</p>
            <p className="text-sm text-muted-foreground/70">123 Business Park, New York, NY 10001</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
