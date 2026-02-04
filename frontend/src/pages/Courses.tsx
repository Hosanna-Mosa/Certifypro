import { Layout } from "@/components/layout/Layout";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CourseCard } from "@/components/cards/CourseCard";
import { courses } from "@/data/mockData";

export default function Courses() {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
            Our Certification Programs
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-primary-foreground/80">
            Choose from our comprehensive range of industry-recognized certification programs. 
            Advance your career with globally accredited training.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <SectionWrapper>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </SectionWrapper>
    </Layout>
  );
}
