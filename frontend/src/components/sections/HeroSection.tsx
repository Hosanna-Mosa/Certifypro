import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play, Award, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const heroStats = [
  { value: "150K+", label: "Professionals Trained" },
  { value: "500+", label: "Corporate Clients" },
  { value: "50+", label: "Countries" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden hero-gradient py-16 md:py-24 lg:py-32">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-white/5" />
        <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/5" />
        <div className="absolute right-1/4 top-1/3 h-40 w-40 rounded-full bg-white/5" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/90"
            >
              <Award className="h-4 w-4" />
              <span>Globally Recognized Certifications</span>
            </motion.div>

            {/* Headline */}
            <h1 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Advance Your Career with{" "}
              <span className="text-accent">Industry-Leading</span> Certifications
            </h1>

            {/* Subheadline */}
            <p className="mb-8 text-lg text-white/80 md:text-xl">
              Join 150,000+ professionals worldwide who have transformed their careers 
              with our accredited training programs. PMP®, CSM®, AWS, and more.
            </p>

            {/* CTA Buttons */}
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link to="/contact">
                <Button variant="hero" size="xl">
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/courses">
                <Button variant="heroOutline" size="xl">
                  <Play className="mr-2 h-5 w-5" />
                  Explore Courses
                </Button>
              </Link>
            </div>

            {/* Trust Points */}
            <div className="flex flex-wrap justify-center gap-6 lg:justify-start">
              {[
                "Accredited Programs",
                "Expert Instructors",
                "24/7 Support",
              ].map((point) => (
                <div key={point} className="flex items-center gap-2 text-white/80">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span className="text-sm font-medium">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl bg-white/10 backdrop-blur-sm p-8 lg:p-10">
              {/* Decorative Elements */}
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-2xl bg-accent/20 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-2xl bg-white/10 blur-xl" />

              <div className="relative">
                <h2 className="mb-6 text-2xl font-bold text-white">
                  Why Choose CertifyPro?
                </h2>

                <div className="space-y-6">
                  {heroStats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
                        <Users className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                        <p className="text-sm text-white/70">{stat.label}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-lg"
                >
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary text-xs font-bold text-white"
                      >
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <div className="ml-2">
                    <p className="text-sm font-semibold text-foreground">4.8/5 Rating</p>
                    <p className="text-xs text-muted-foreground">Based on 10,000+ reviews</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
