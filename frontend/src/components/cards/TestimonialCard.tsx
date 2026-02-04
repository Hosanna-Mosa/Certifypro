import { Star, Quote } from "lucide-react";
import { Testimonial } from "@/data/mockData";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl bg-card p-6 card-shadow",
        className
      )}
    >
      {/* Quote Icon */}
      <Quote className="mb-4 h-8 w-8 text-primary/20" />

      {/* Review Text */}
      <p className="mb-6 flex-1 text-muted-foreground leading-relaxed">
        "{testimonial.review}"
      </p>

      {/* Rating */}
      <div className="mb-4 flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              i < testimonial.rating
                ? "fill-accent text-accent"
                : "fill-muted text-muted"
            )}
          />
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <span className="text-lg font-semibold text-primary">
            {testimonial.name.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-semibold text-card-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">
            {testimonial.role} at {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}
