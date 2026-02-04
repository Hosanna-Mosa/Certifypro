import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { LeadForm } from "@/components/forms/LeadForm";

const benefits = [
  "Free career counseling session",
  "Personalized learning path",
  "Flexible payment options",
  "Lifetime access to materials",
  "24/7 expert support",
  "Job placement assistance",
];

export function LeadCaptureSection() {
  return (
    <SectionWrapper className="bg-muted/30">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Get Started Today
          </p>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Ready to Transform Your Career?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Take the first step towards your professional goals. Schedule a free 
            consultation with our career experts and discover the right certification path for you.
          </p>

          <ul className="space-y-4">
            {benefits.map((benefit, index) => (
              <motion.li
                key={benefit}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-success/10">
                  <CheckCircle className="h-4 w-4 text-success" />
                </div>
                <span className="text-foreground">{benefit}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <LeadForm />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
