import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CourseCard } from "@/components/cards/CourseCard";
import { courses } from "@/data/mockData";

export function FeaturedCourses() {
  const featuredCourses = courses.filter((course) => course.featured);

  return (
    <SectionWrapper id="courses" gradient>
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
          Popular Programs
        </p>
        <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
          Featured Certifications
        </h2>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Choose from our most popular certification programs trusted by professionals worldwide. 
          Start your journey to career advancement today.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {featuredCourses.map((course, index) => (
          <CourseCard key={course.id} course={course} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
