export interface Course {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  duration: string;
  originalPrice: number;
  discountPrice: number;
  discountPercent: number;
  rating: number;
  reviews: number;
  students: number;
  category: string;
  image: string;
  featured: boolean;
  curriculum: CurriculumModule[];
  highlights: string[];
}

export interface CurriculumModule {
  title: string;
  topics: string[];
  duration: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  review: string;
  rating: number;
}

export interface TrustPoint {
  icon: string;
  title: string;
  description: string;
}

export const courses: Course[] = [
  {
    id: "pmp-certification",
    title: "Project Management Professional (PMP)® Certification Training",
    shortTitle: "PMP® Certification",
    description: "Master project management fundamentals and earn the globally recognized PMP® certification. Learn to lead projects with confidence.",
    duration: "35 Hours",
    originalPrice: 1499,
    discountPrice: 699,
    discountPercent: 53,
    rating: 4.9,
    reviews: 2847,
    students: 45000,
    category: "Project Management",
    image: "/placeholder.svg",
    featured: true,
    highlights: [
      "35 PDU certificate included",
      "Aligned with PMBOK® Guide 7th Edition",
      "Real-world case studies",
      "Exam simulation tests",
      "Lifetime access to materials"
    ],
    curriculum: [
      {
        title: "Introduction to Project Management",
        topics: ["What is Project Management?", "Project Life Cycle", "Organizational Structures", "Role of a Project Manager"],
        duration: "4 Hours"
      },
      {
        title: "Project Planning & Execution",
        topics: ["Scope Management", "Schedule Management", "Cost Management", "Quality Management"],
        duration: "8 Hours"
      },
      {
        title: "Risk & Stakeholder Management",
        topics: ["Risk Identification", "Risk Analysis", "Stakeholder Engagement", "Communication Planning"],
        duration: "6 Hours"
      },
      {
        title: "Agile & Hybrid Approaches",
        topics: ["Agile Fundamentals", "Scrum Framework", "Kanban", "Hybrid Methodologies"],
        duration: "8 Hours"
      },
      {
        title: "Exam Preparation",
        topics: ["Exam Format", "Sample Questions", "Time Management", "Tips & Strategies"],
        duration: "9 Hours"
      }
    ]
  },
  {
    id: "csm-certification",
    title: "Certified ScrumMaster® (CSM) Certification Training",
    shortTitle: "CSM® Certification",
    description: "Become a Certified ScrumMaster® and lead agile teams effectively. Learn Scrum principles from certified trainers.",
    duration: "16 Hours",
    originalPrice: 1299,
    discountPrice: 549,
    discountPercent: 58,
    rating: 4.8,
    reviews: 1923,
    students: 32000,
    category: "Agile",
    image: "/placeholder.svg",
    featured: true,
    highlights: [
      "Scrum Alliance certified",
      "2-year CSM certification",
      "Interactive workshops",
      "Group exercises",
      "Free exam attempt"
    ],
    curriculum: [
      {
        title: "Agile & Scrum Fundamentals",
        topics: ["Agile Manifesto", "Scrum Values", "Scrum Pillars", "Empirical Process Control"],
        duration: "4 Hours"
      },
      {
        title: "Scrum Roles & Responsibilities",
        topics: ["Product Owner", "Scrum Master", "Development Team", "Stakeholders"],
        duration: "4 Hours"
      },
      {
        title: "Scrum Events",
        topics: ["Sprint Planning", "Daily Scrum", "Sprint Review", "Sprint Retrospective"],
        duration: "4 Hours"
      },
      {
        title: "Scrum Artifacts & Certification",
        topics: ["Product Backlog", "Sprint Backlog", "Increment", "Exam Preparation"],
        duration: "4 Hours"
      }
    ]
  },
  {
    id: "aws-solutions-architect",
    title: "AWS Solutions Architect Associate Certification",
    shortTitle: "AWS Architect",
    description: "Design and deploy scalable systems on AWS. Prepare for the AWS Solutions Architect Associate exam.",
    duration: "40 Hours",
    originalPrice: 1799,
    discountPrice: 799,
    discountPercent: 56,
    rating: 4.9,
    reviews: 3156,
    students: 52000,
    category: "Cloud Computing",
    image: "/placeholder.svg",
    featured: true,
    highlights: [
      "Hands-on AWS labs",
      "Real-world projects",
      "Practice exams included",
      "Cloud architecture patterns",
      "Cost optimization strategies"
    ],
    curriculum: [
      {
        title: "AWS Fundamentals",
        topics: ["AWS Global Infrastructure", "IAM", "EC2", "S3"],
        duration: "10 Hours"
      },
      {
        title: "Networking & Security",
        topics: ["VPC", "Security Groups", "NACLs", "Route 53"],
        duration: "10 Hours"
      },
      {
        title: "Database & Storage",
        topics: ["RDS", "DynamoDB", "ElastiCache", "EBS"],
        duration: "10 Hours"
      },
      {
        title: "Architecture & Exam Prep",
        topics: ["Well-Architected Framework", "High Availability", "Disaster Recovery", "Practice Tests"],
        duration: "10 Hours"
      }
    ]
  },
  {
    id: "six-sigma-green-belt",
    title: "Lean Six Sigma Green Belt Certification",
    shortTitle: "Six Sigma Green Belt",
    description: "Master process improvement methodologies and earn your Green Belt certification. IASSC accredited program.",
    duration: "24 Hours",
    originalPrice: 999,
    discountPrice: 449,
    discountPercent: 55,
    rating: 4.7,
    reviews: 1456,
    students: 28000,
    category: "Quality Management",
    image: "/placeholder.svg",
    featured: false,
    highlights: [
      "IASSC accredited",
      "DMAIC methodology",
      "Statistical tools training",
      "Real project work",
      "Industry case studies"
    ],
    curriculum: [
      {
        title: "Define Phase",
        topics: ["Project Charter", "Voice of Customer", "SIPOC", "CTQ Trees"],
        duration: "6 Hours"
      },
      {
        title: "Measure Phase",
        topics: ["Data Collection", "Process Mapping", "Measurement Systems", "Baseline Metrics"],
        duration: "6 Hours"
      },
      {
        title: "Analyze Phase",
        topics: ["Root Cause Analysis", "Statistical Analysis", "Hypothesis Testing", "Regression"],
        duration: "6 Hours"
      },
      {
        title: "Improve & Control",
        topics: ["Solution Development", "Pilot Testing", "Control Charts", "Sustainability"],
        duration: "6 Hours"
      }
    ]
  },
  {
    id: "data-science-bootcamp",
    title: "Data Science & Machine Learning Bootcamp",
    shortTitle: "Data Science Bootcamp",
    description: "Comprehensive training in Python, ML, and data analysis. Build real-world projects and launch your data career.",
    duration: "60 Hours",
    originalPrice: 2499,
    discountPrice: 999,
    discountPercent: 60,
    rating: 4.8,
    reviews: 2234,
    students: 38000,
    category: "Data Science",
    image: "/placeholder.svg",
    featured: true,
    highlights: [
      "Python & SQL mastery",
      "Machine learning algorithms",
      "Real datasets & projects",
      "Portfolio building",
      "Career guidance"
    ],
    curriculum: [
      {
        title: "Python Programming",
        topics: ["Python Basics", "NumPy", "Pandas", "Data Visualization"],
        duration: "15 Hours"
      },
      {
        title: "Statistics & Probability",
        topics: ["Descriptive Stats", "Probability", "Hypothesis Testing", "A/B Testing"],
        duration: "10 Hours"
      },
      {
        title: "Machine Learning",
        topics: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Feature Engineering"],
        duration: "20 Hours"
      },
      {
        title: "Projects & Deployment",
        topics: ["Capstone Project", "Model Deployment", "MLOps Basics", "Portfolio Review"],
        duration: "15 Hours"
      }
    ]
  },
  {
    id: "itil-foundation",
    title: "ITIL® 4 Foundation Certification Training",
    shortTitle: "ITIL® 4 Foundation",
    description: "Learn IT service management best practices. PeopleCert accredited ITIL® 4 Foundation certification course.",
    duration: "16 Hours",
    originalPrice: 899,
    discountPrice: 399,
    discountPercent: 56,
    rating: 4.6,
    reviews: 1678,
    students: 25000,
    category: "IT Service Management",
    image: "/placeholder.svg",
    featured: false,
    highlights: [
      "PeopleCert accredited",
      "Official ITIL® materials",
      "Exam voucher included",
      "Case study exercises",
      "Practical scenarios"
    ],
    curriculum: [
      {
        title: "ITIL® 4 Overview",
        topics: ["Service Management", "Key Concepts", "Guiding Principles", "Four Dimensions"],
        duration: "4 Hours"
      },
      {
        title: "Service Value System",
        topics: ["Value Chain", "Governance", "Continual Improvement", "Practices Overview"],
        duration: "4 Hours"
      },
      {
        title: "ITIL® Practices",
        topics: ["Incident Management", "Problem Management", "Change Enablement", "Service Desk"],
        duration: "4 Hours"
      },
      {
        title: "Exam Preparation",
        topics: ["Mock Tests", "Key Terms", "Exam Tips", "Review Session"],
        duration: "4 Hours"
      }
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    role: "Senior Project Manager",
    company: "Microsoft",
    image: "/placeholder.svg",
    review: "The PMP certification training was exceptional. The instructors were knowledgeable and the materials were comprehensive. I passed my exam on the first attempt!",
    rating: 5
  },
  {
    id: "2",
    name: "James Chen",
    role: "Scrum Master",
    company: "Amazon",
    image: "/placeholder.svg",
    review: "Best CSM training I've attended. The interactive workshops and real-world scenarios helped me understand Scrum deeply. Highly recommended!",
    rating: 5
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "Cloud Architect",
    company: "Netflix",
    image: "/placeholder.svg",
    review: "The AWS certification course was hands-on and practical. The lab sessions were invaluable for understanding cloud architecture patterns.",
    rating: 5
  },
  {
    id: "4",
    name: "Michael Thompson",
    role: "Data Scientist",
    company: "Google",
    image: "/placeholder.svg",
    review: "Comprehensive data science bootcamp that covered everything from basics to advanced ML. The projects helped me build a strong portfolio.",
    rating: 4
  },
  {
    id: "5",
    name: "Priya Sharma",
    role: "Quality Manager",
    company: "IBM",
    image: "/placeholder.svg",
    review: "The Six Sigma Green Belt training was transformative for my career. I now lead process improvement initiatives at my organization.",
    rating: 5
  }
];

export const trustPoints: TrustPoint[] = [
  {
    icon: "Globe",
    title: "Global Expert Trainers",
    description: "Learn from industry veterans with 15+ years of experience across Fortune 500 companies."
  },
  {
    icon: "Award",
    title: "Accredited Certifications",
    description: "All our programs are accredited by leading certification bodies like PMI, Scrum Alliance, and IASSC."
  },
  {
    icon: "Users",
    title: "500+ Corporate Clients",
    description: "Trusted by global enterprises including Microsoft, Amazon, Google, and IBM for employee training."
  },
  {
    icon: "Headphones",
    title: "24/7 Learning Support",
    description: "Get round-the-clock assistance from our dedicated support team throughout your learning journey."
  }
];

export const companyLogos = [
  "Microsoft", "Amazon", "Google", "IBM", "Deloitte", 
  "Accenture", "Infosys", "TCS", "Wipro", "Cognizant"
];

export const stats = [
  { value: "150,000+", label: "Professionals Trained" },
  { value: "500+", label: "Corporate Clients" },
  { value: "50+", label: "Countries Reached" },
  { value: "4.8/5", label: "Average Rating" }
];
