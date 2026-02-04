import { Link } from "react-router-dom";
import { Clock, Star, Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Course } from "@/data/mockData";
import { cn } from "@/lib/utils";

interface CourseCardProps {
  course: Course;
  index?: number;
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-card card-shadow transition-all duration-300 hover:card-shadow-hover"
    >
      {/* Discount Badge */}
      <div className="absolute right-4 top-4 z-10">
        <Badge className="bg-offer text-offer-foreground font-semibold px-3 py-1">
          {course.discountPercent}% OFF
        </Badge>
      </div>

      {/* Image Placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl font-bold text-primary/20">
            {course.shortTitle.charAt(0)}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-card/80 to-transparent p-4">
          <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
            {course.category}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
          {course.title}
        </h3>
        
        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
          {course.description}
        </p>

        {/* Stats */}
        <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span>{course.rating}</span>
            <span className="text-muted-foreground/60">({course.reviews.toLocaleString()})</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{(course.students / 1000).toFixed(0)}k+</span>
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-4 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-primary">${course.discountPrice}</span>
          <span className="text-sm text-muted-foreground line-through">${course.originalPrice}</span>
        </div>

        {/* CTA */}
        <Link to={`/courses/${course.id}`} className="mt-auto">
          <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all">
            View Details
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
