import { useState, useEffect } from "react";
import { Clock, Percent, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function OfferBanner() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          // Reset countdown
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary via-blue-600 to-primary py-12 md:py-16">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2">
              <Percent className="h-4 w-4 text-accent-foreground" />
              <span className="text-sm font-semibold text-accent-foreground">
                Limited Time Offer
              </span>
            </div>
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
              Get Up to 60% Off on All Certifications!
            </h2>
            <p className="text-lg text-white/80">
              Don't miss this exclusive opportunity to advance your career. 
              Enroll now and save big on industry-recognized certifications.
            </p>
          </motion.div>

          {/* Timer & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Countdown Timer */}
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-white/80" />
              <span className="text-sm font-medium text-white/80">Offer ends in:</span>
            </div>
            
            <div className="flex gap-3">
              {[
                { value: timeLeft.hours, label: "Hours" },
                { value: timeLeft.minutes, label: "Mins" },
                { value: timeLeft.seconds, label: "Secs" },
              ].map((item, index) => (
                <div key={item.label} className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm md:h-20 md:w-20">
                    <span className="text-2xl font-bold text-white md:text-3xl">
                      {formatNumber(item.value)}
                    </span>
                  </div>
                  <span className="mt-2 text-xs text-white/70">{item.label}</span>
                </div>
              ))}
            </div>

            <Link to="/contact">
              <Button variant="hero" size="xl" className="animate-pulse-glow">
                Claim Your Discount
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
