import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Star, Users, CheckCircle, Award, Download, ArrowLeft } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LeadForm } from "@/components/forms/LeadForm";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { courses } from "@/data/mockData";

const faqs = [
  {
    question: "What are the prerequisites for this course?",
    answer: "No specific prerequisites are required. However, having some basic understanding of the subject matter will help you get the most out of the training."
  },
  {
    question: "Will I receive a certificate upon completion?",
    answer: "Yes, upon successful completion of the course and passing the exam, you will receive an industry-recognized certification that is valid worldwide."
  },
  {
    question: "Is the course available online?",
    answer: "Yes, we offer both live online instructor-led training and self-paced online learning options to suit your schedule and learning preferences."
  },
  {
    question: "What is the refund policy?",
    answer: "We offer a 100% money-back guarantee if you are not satisfied with the course within the first 7 days of enrollment."
  },
  {
    question: "How long do I have access to the course materials?",
    answer: "You get lifetime access to all course materials, including future updates and additional resources."
  }
];

export default function CourseDetails() {
  const { courseId } = useParams();
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="mb-4 text-3xl font-bold">Course Not Found</h1>
          <p className="mb-8 text-muted-foreground">
            The course you're looking for doesn't exist.
          </p>
          <Link to="/courses">
            <Button>View All Courses</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Course Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              <Link
                to="/courses"
                className="mb-6 inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Courses
              </Link>

              <Badge className="mb-4 bg-accent text-accent-foreground">
                {course.discountPercent}% OFF - Limited Time
              </Badge>

              <h1 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
                {course.title}
              </h1>

              <p className="mb-6 text-lg text-primary-foreground/80">
                {course.description}
              </p>

              {/* Stats */}
              <div className="mb-8 flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Clock className="h-5 w-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Star className="h-5 w-5 fill-accent text-accent" />
                  <span>{course.rating} ({course.reviews.toLocaleString()} reviews)</span>
                </div>
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Users className="h-5 w-5" />
                  <span>{course.students.toLocaleString()}+ enrolled</span>
                </div>
              </div>

              {/* Highlights */}
              <div className="grid gap-3 sm:grid-cols-2">
                {course.highlights.map((highlight) => (
                  <div key={highlight} className="flex items-center gap-2 text-primary-foreground/90">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span className="text-sm">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Pricing Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="rounded-2xl bg-card p-6 shadow-xl">
                <div className="mb-6 text-center">
                  <div className="mb-2 flex items-baseline justify-center gap-2">
                    <span className="text-4xl font-bold text-primary">${course.discountPrice}</span>
                    <span className="text-lg text-muted-foreground line-through">${course.originalPrice}</span>
                  </div>
                  <Badge className="bg-offer/10 text-offer">
                    Save ${course.originalPrice - course.discountPrice}
                  </Badge>
                </div>

                <div className="space-y-4">
                  <Link to="/contact" className="block">
                    <Button variant="cta" size="lg" className="w-full">
                      Enroll Now
                    </Button>
                  </Link>
                  <Button variant="outline" size="lg" className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Download Brochure
                  </Button>
                </div>

                <div className="mt-6 space-y-3 border-t pt-6">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Award className="h-4 w-4 text-primary" />
                    Globally recognized certification
                  </p>
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-success" />
                    100% money-back guarantee
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-6 text-2xl font-bold text-foreground">Course Curriculum</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {course.curriculum.map((module, index) => (
                <AccordionItem
                  key={index}
                  value={`module-${index}`}
                  className="rounded-lg border bg-card px-6"
                >
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center gap-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                        {index + 1}
                      </span>
                      <div className="text-left">
                        <p className="font-semibold text-foreground">{module.title}</p>
                        <p className="text-sm text-muted-foreground">{module.duration}</p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="ml-12 space-y-2">
                      {module.topics.map((topic) => (
                        <li key={topic} className="flex items-center gap-2 text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-success" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Sidebar Form */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <LeadForm />
          </div>
        </div>
      </SectionWrapper>

      {/* FAQs */}
      <SectionWrapper className="bg-muted/30">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="rounded-lg border bg-card px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </SectionWrapper>
    </Layout>
  );
}
