import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { courses } from "@/data/mockData";
import { cn } from "@/lib/utils";

interface LeadFormProps {
  className?: string;
  compact?: boolean;
}

export function LeadForm({ className, compact = false }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    certification: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", phone: "", certification: "" });
  };

  if (submitted) {
    return (
      <div className={cn("flex flex-col items-center justify-center rounded-2xl bg-card p-8 text-center card-shadow", className)}>
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
          <CheckCircle className="h-8 w-8 text-success" />
        </div>
        <h3 className="mb-2 text-xl font-semibold text-card-foreground">Thank You!</h3>
        <p className="text-muted-foreground">
          We've received your request. Our team will contact you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-2xl bg-card p-6 card-shadow md:p-8",
        className
      )}
    >
      {!compact && (
        <div className="mb-6 text-center">
          <h3 className="mb-2 text-xl font-semibold text-card-foreground">
            Get Free Consultation
          </h3>
          <p className="text-sm text-muted-foreground">
            Talk to our experts and find the right certification for you
          </p>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-sm font-medium">
            Full Name
          </Label>
          <Input
            id="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="email" className="text-sm font-medium">
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="phone" className="text-sm font-medium">
            Phone Number
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="Enter your phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="certification" className="text-sm font-medium">
            Interested Certification
          </Label>
          <Select
            value={formData.certification}
            onValueChange={(value) => setFormData({ ...formData, certification: value })}
          >
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select a certification" />
            </SelectTrigger>
            <SelectContent>
              {courses.map((course) => (
                <SelectItem key={course.id} value={course.id}>
                  {course.shortTitle}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button type="submit" variant="cta" size="lg" className="w-full">
          <Send className="mr-2 h-4 w-4" />
          Get Free Consultation
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          By submitting, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </form>
  );
}
