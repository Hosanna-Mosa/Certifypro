import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { companyLogos } from "@/data/mockData";

export function TrustLogos() {
  return (
    <SectionWrapper className="bg-muted/30 py-12 md:py-16">
      <div className="text-center">
        <p className="mb-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Trusted by 500+ Companies Worldwide
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {companyLogos.map((logo, index) => (
            <motion.div
              key={logo}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex h-12 items-center justify-center px-4"
            >
              <span className="text-xl font-bold text-muted-foreground/50 transition-colors hover:text-muted-foreground">
                {logo}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
