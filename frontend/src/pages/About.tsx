import { motion } from "framer-motion";
import { Target, Eye, Globe, Users, Award, TrendingUp } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { stats } from "@/data/mockData";

const achievements = [
  { icon: Users, value: "150,000+", label: "Professionals Trained" },
  { icon: Award, value: "50+", label: "Certification Programs" },
  { icon: Globe, value: "50+", label: "Countries Reached" },
  { icon: TrendingUp, value: "95%", label: "Success Rate" },
];

const trainers = [
  {
    name: "Dr. Sarah Johnson",
    role: "PMP & Agile Expert",
    experience: "20+ years",
    description: "Former VP at Microsoft with extensive project management expertise."
  },
  {
    name: "Michael Chen",
    role: "AWS Solutions Architect",
    experience: "15+ years",
    description: "Cloud architecture specialist with Fortune 500 experience."
  },
  {
    name: "Emily Rodriguez",
    role: "Six Sigma Black Belt",
    experience: "18+ years",
    description: "Quality management expert with automotive industry background."
  },
  {
    name: "David Thompson",
    role: "Data Science Lead",
    experience: "12+ years",
    description: "Machine learning specialist and former Google engineer."
  },
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
              About CertifyPro
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-primary-foreground/80">
              Empowering professionals worldwide with industry-leading certification training 
              since 2010. Your success is our mission.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
              Our Story
            </p>
            <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
              Transforming Careers, One Certification at a Time
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2010, CertifyPro began with a simple mission: to make world-class 
                professional certification training accessible to everyone. What started as a 
                small team of passionate trainers has grown into a global learning platform.
              </p>
              <p>
                Today, we've trained over 150,000 professionals across 50+ countries, partnering 
                with Fortune 500 companies and leading certification bodies to deliver the highest 
                quality training programs.
              </p>
              <p>
                Our commitment to excellence, combined with our innovative learning methodologies, 
                has earned us recognition as a trusted leader in professional development and 
                certification training.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 p-8 lg:p-12">
              <div className="grid gap-6 sm:grid-cols-2">
                {achievements.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="rounded-xl bg-card p-6 text-center card-shadow"
                  >
                    <item.icon className="mx-auto mb-3 h-8 w-8 text-primary" />
                    <p className="text-2xl font-bold text-foreground">{item.value}</p>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Mission & Vision */}
      <SectionWrapper className="bg-muted/30">
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl bg-card p-8 card-shadow"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <Target className="h-7 w-7 text-primary" />
            </div>
            <h3 className="mb-4 text-xl font-bold text-foreground">Our Mission</h3>
            <p className="text-muted-foreground">
              To democratize professional education by providing accessible, high-quality 
              certification training that empowers individuals to achieve their career goals 
              and organizations to build capable teams.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl bg-card p-8 card-shadow"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <Eye className="h-7 w-7 text-primary" />
            </div>
            <h3 className="mb-4 text-xl font-bold text-foreground">Our Vision</h3>
            <p className="text-muted-foreground">
              To be the world's most trusted professional training partner, recognized for 
              our excellence in delivery, innovation in learning, and commitment to student 
              success across all industries and geographies.
            </p>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Trainers */}
      <SectionWrapper>
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Expert Faculty
          </p>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Learn From Industry Leaders
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Our trainers bring decades of real-world experience from top global companies.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl bg-card p-6 text-center card-shadow"
            >
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <span className="text-2xl font-bold text-primary">
                  {trainer.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h3 className="mb-1 font-semibold text-foreground">{trainer.name}</h3>
              <p className="mb-1 text-sm text-primary">{trainer.role}</p>
              <p className="mb-3 text-xs text-muted-foreground">{trainer.experience}</p>
              <p className="text-sm text-muted-foreground">{trainer.description}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Global Presence */}
      <SectionWrapper className="bg-muted/30">
        <div className="text-center">
          <Globe className="mx-auto mb-6 h-16 w-16 text-primary" />
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Global Presence
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            With training centers and online programs reaching 50+ countries, we're committed 
            to making professional development accessible worldwide.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["North America", "Europe", "Asia Pacific", "Middle East", "Africa", "Latin America"].map((region) => (
              <span
                key={region}
                className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
              >
                {region}
              </span>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </Layout>
  );
}
