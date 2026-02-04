import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedCourses } from "@/components/sections/FeaturedCourses";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustLogos } from "@/components/sections/TrustLogos";
import { OfferBanner } from "@/components/sections/OfferBanner";
import { LeadCaptureSection } from "@/components/sections/LeadCaptureSection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <TrustLogos />
      <FeaturedCourses />
      <WhyChooseUs />
      <OfferBanner />
      <Testimonials />
      <LeadCaptureSection />
    </Layout>
  );
};

export default Index;
