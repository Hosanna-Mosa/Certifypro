import { Globe, Award, Users, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { trustPoints } from "@/data/mockData";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Award,
  Users,
  Headphones,
};

export function WhyChooseUs() {
  return (
    <SectionWrapper className="bg-muted/50">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
          Our Advantages
        </p>
        <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
          Why Choose CertifyPro?
        </h2>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          We're committed to your success with world-class training, expert instructors, 
          and comprehensive support at every step.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {trustPoints.map((point, index) => {
          const Icon = iconMap[point.icon] || Globe;
          return (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group text-center"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                <Icon className="h-8 w-8 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="mb-3 text-lg font-semibold text-foreground">
                {point.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {point.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
