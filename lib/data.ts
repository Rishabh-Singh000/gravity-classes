import { IMAGES } from "./images";

export interface Course {
  name: string;
  eligibility: string;
  target: string;
  duration: string;
  desc: string;
  badge?: "Most Popular" | "New Batch" | "Top Rated";
}

export interface Topper {
  name: string;
  exam: string;
  rank: string;
  initials: string;
  quote: string;
  image?: string;
}

export interface FacultyMember {
  name: string;
  subject: string;
  experience: string;
  credentials: string;
  image?: string;
  initials: string;
}

export interface Branch {
  name: string;
  address: string;
  phone: string;
  email: string;
  image?: string;
}

export interface BlogPost {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image?: string;
  link?: string;
}

export interface Testimonial {
  name: string;
  exam: string;
  initials: string;
  videoUrl?: string;
}

export interface Feature {
  icon: string;
  title: string;
  desc: string;
}

export interface GTSEInfo {
  title: string;
  subtitle: string;
  eligibility: string;
  duration: string;
  questions: string;
  frequency: string;
  scholarshipTiers: { label: string; value: string }[];
  phone: string;
  portalUrl: string;
}

export const COURSES: Course[] = [
  {
    name: "IGNITE",
    eligibility: "After Class VII",
    target: "Foundation",
    duration: "5 Years",
    desc: "Comprehensive classroom program for NTSE, KVPY, Olympiad preparation starting early.",
    badge: "New Batch",
  },
  {
    name: "KINDLE",
    eligibility: "After Class VIII",
    target: "Foundation",
    duration: "4 Years",
    desc: "Intensive classroom program for NTSE, KVPY, Olympiad with strong conceptual foundation.",
  },
  {
    name: "SPARK",
    eligibility: "After Class X",
    target: "JEE Main + Advanced",
    duration: "2 Years",
    desc: "Classroom Program for JEE (Main+Advanced), KVPY, Olympiad with comprehensive syllabus coverage.",
    badge: "Most Popular",
  },
  {
    name: "NURTURE",
    eligibility: "After Class X",
    target: "NEET-UG",
    duration: "2 Years",
    desc: "Classroom Program for NEET, KVPY, Olympiad with focus on Biology, Physics & Chemistry.",
    badge: "Top Rated",
  },
  {
    name: "SIP JEE",
    eligibility: "After Class X",
    target: "JEE Main + Advanced",
    duration: "2 Years",
    desc: "School Integrated Program — JEE coaching alongside regular schooling for balanced preparation.",
  },
  {
    name: "SIP NEET",
    eligibility: "After Class X",
    target: "NEET-UG",
    duration: "2 Years",
    desc: "School Integrated Program for NEET-UG with complete school curriculum alignment.",
  },
  {
    name: "ENTHUSIAST",
    eligibility: "After Class XI",
    target: "JEE Main + Advanced",
    duration: "1 Year",
    desc: "Classroom Program for JEE (Main+Advanced), KVPY, Olympiad — intensive one-year preparation.",
  },
  {
    name: "IMPULSE",
    eligibility: "After Class XI",
    target: "NEET-UG",
    duration: "1 Year",
    desc: "School Integrated Program for NEET-UG, KVPY, Board exams — focused one-year plan.",
  },
  {
    name: "PERFORMER",
    eligibility: "After Class XII",
    target: "JEE Main + Advanced",
    duration: "1 Year",
    desc: "Classroom Program for JEE (Main+Advanced) dropper batch — rigorous training for repeat attempt.",
  },
  {
    name: "ACHIEVER",
    eligibility: "After Class XII",
    target: "NEET-UG",
    duration: "1 Year",
    desc: "Classroom Program for NEET dropper batch — dedicated repeat program with exhaustive test series.",
  },
];

export const TOPPERS: Topper[] = [
  {
    name: "Ojas Singhal",
    exam: "JEE Main 2026",
    rank: "99.973 %ile",
    initials: "OS",
    quote: "Gravity Classes' systematic approach and dedicated faculty helped me achieve the city topper rank.",
    image: IMAGES.toppers.ojasSinghal,
  },
  {
    name: "Tannya Singh",
    exam: "JEE Advanced 2023",
    rank: "IIT Guwahati",
    initials: "TS",
    quote: "The comprehensive test series and doubt-clearing sessions were instrumental in my JEE success.",
  },
  {
    name: "Siddhant Jain",
    exam: "JEE Advanced 2023",
    rank: "IIT Guwahati",
    initials: "SJ",
    quote: "Gravity Classes provided the perfect environment for focused JEE Advanced preparation.",
  },
  {
    name: "Zahid Khan",
    exam: "NEET-UG 2021",
    rank: "Medical Selection",
    initials: "ZK",
    quote: "The biology faculty and regular mock tests were the key to my NEET success.",
    image: IMAGES.toppers.zahidKhan,
  },
  {
    name: "Rohan Gupta",
    exam: "JEE Advanced 2022",
    rank: "AIR 42",
    initials: "RG",
    quote: "Gravity Classes transformed my approach to problem-solving in Physics and Mathematics.",
  },
  {
    name: "Priya Sharma",
    exam: "NEET-UG 2022",
    rank: "AIR 156",
    initials: "PS",
    quote: "The faculty's guidance and structured study material were invaluable for NEET preparation.",
  },
  {
    name: "Ankit Verma",
    exam: "JEE Advanced 2021",
    rank: "AIR 198",
    initials: "AV",
    quote: "Regular tests and DPPs kept me exam-ready throughout my preparation journey.",
  },
  {
    name: "Sneha Patel",
    exam: "NEET-UG 2023",
    rank: "AIR 312",
    initials: "SP",
    quote: "The online test portal and performance tracking helped me identify and improve weak areas.",
  },
];

export const FACULTY: FacultyMember[] = [
  {
    name: "Ashfaq Sir",
    subject: "Physics",
    experience: "15+ Years",
    credentials: "IIT Alumnus",
    image: IMAGES.faculty.ashfaqSir,
    initials: "AS",
  },
  {
    name: "ALK Sir",
    subject: "Physics",
    experience: "12+ Years",
    credentials: "M.Sc. Physics",
    initials: "AK",
  },
  {
    name: "Dr. Sharma",
    subject: "Chemistry",
    experience: "18+ Years",
    credentials: "Ph.D. Organic Chemistry",
    initials: "DS",
  },
  {
    name: "Prof. Gupta",
    subject: "Mathematics",
    experience: "20+ Years",
    credentials: "NIT Alumnus",
    initials: "PG",
  },
  {
    name: "Dr. Verma",
    subject: "Biology",
    experience: "14+ Years",
    credentials: "MBBS, MD",
    initials: "DV",
  },
];

export const BRANCHES: Branch[] = [
  {
    name: "Hazratganj (Head Office)",
    address: "9A Shahnajaf Road, Opp. Saint Francis College, Hazratganj, Lucknow",
    phone: "9935552255",
    email: "enquiry@gravityclasses.org",
  },
  {
    name: "Aliganj",
    address: "B1/8, 3rd Floor, Ved Plaza, Sector-F Rd, above Trends, Kapoorthla, Lucknow",
    phone: "9935552255",
    email: "gravityclasseskapoorthala@gmail.com",
    image: IMAGES.branches.aliganj,
  },
  {
    name: "Gomti Nagar",
    address: "Phase-2, near Kathauta Chauraha Road, Vinamra Khand, Gomti Nagar, Lucknow",
    phone: "9935552255",
    email: "enquiry@gravityclasses.org",
  },
  {
    name: "Indira Nagar",
    address: "D-3221, Indira Nagar, Near Munshipulia, Lucknow",
    phone: "9935552255",
    email: "enquiry@gravityclasses.org",
    image: IMAGES.branches.indiraNagar,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "JEE Advanced 2022 Results — Best JEE Coaching in Lucknow",
    date: "April 12, 2023",
    category: "JEE",
    excerpt: "Gravity Classes students excel in JEE Advanced with outstanding ranks and selections.",
    image: IMAGES.blog.jeeAdvancedCoaching,
    link: "https://gravityclasses.org/best-jee-coaching-lucknow-results/",
  },
  {
    title: "Admission Open: IIT-JEE / NEET / Medical — Choose Your Dream",
    date: "April 1, 2023",
    category: "Admission",
    excerpt: "Enroll now for the new academic session at Lucknow's most trusted coaching institute.",
    image: IMAGES.blog.admissionOpen,
    link: "https://gravityclasses.org/admission-open-for-iit-jee-neet-medical-choose-your-dream-and-make-it-a-reality/",
  },
  {
    title: "Top NEET Coaching Institutes in Lucknow",
    date: "March 25, 2023",
    category: "NEET",
    excerpt: "Why Gravity Classes ranks among the top choices for medical aspirants in Lucknow.",
    image: IMAGES.blog.neetPrep1,
    link: "https://gravityclasses.org/top-neet-coaching-institutes-in-lucknow/",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  { name: "Siddhant Jain", exam: "JEE Advanced 2023", initials: "SJ" },
  { name: "Tannya Singh", exam: "JEE Advanced 2023", initials: "TS" },
  { name: "Kanishk Sharma", exam: "JEE Advanced 2022", initials: "KS" },
];

export const FEATURES: Feature[] = [
  { icon: "clock", title: "10+ Years Excellence", desc: "Over a decade of producing top JEE & NEET rankers from Lucknow." },
  { icon: "users", title: "Expert Faculty Team", desc: "100+ IITians, NITians, Doctors & PhD holders as dedicated educators." },
  { icon: "clipboard", title: "Comprehensive Test Series", desc: "Weekly, monthly & cumulative tests with All-India ranking." },
  { icon: "heart", title: "Personal Mentorship", desc: "One-on-one mentoring and counseling for every student." },
  { icon: "trophy", title: "Scholarship Opportunities", desc: "GTSE offers up to 100% scholarship for deserving students." },
  { icon: "bar-chart", title: "Proven Results", desc: "5000+ JEE & 4500+ NEET selections speak for themselves." },
];

export const GTSE_DATA: GTSEInfo = {
  title: "GTSE — Gravity Talent Search Examination",
  subtitle: "Win up to 100% Scholarship on JEE, NEET & Foundation Courses",
  eligibility: "Class VII – XII",
  duration: "120 minutes",
  questions: "60",
  frequency: "Every Sunday",
  scholarshipTiers: [
    { label: "Top 5%", value: "100% Scholarship" },
    { label: "Top 15%", value: "50% Scholarship" },
    { label: "Top 30%", value: "25% Scholarship" },
  ],
  phone: "840 000 2983",
  portalUrl: "https://gtseportal.gravityclasses.org/",
};

export const CONTACT = {
  phone: "9935552255",
  email: "enquiry@gravityclasses.org",
  address: "9A Shahnajaf Road, Opp. Saint Francis College, Hazratganj, Lucknow - 226001",
  social: {
    youtube: "https://www.youtube.com/@GravityClasses_JEE-NEET",
    instagram: "https://instagram.com/gravityclasses_jee_neet",
    twitter: "https://twitter.com/GravityOrienti1",
    facebook: "https://www.facebook.com/gravityorientingintelligence",
  },
  gtsePhone: "840 000 2983",
};

export const STATS = [
  { label: "Years of Excellence", value: "10+" },
  { label: "JEE Selections", value: "5000+" },
  { label: "NEET Selections", value: "4500+" },
  { label: "Expert Faculty", value: "100+" },
];

export const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  {
    label: "Courses",
    href: "#courses",
    dropdown: [
      { label: "Medical – NEET & AIIMS", href: "#courses" },
      { label: "IIT-JEE (Main + Advanced)", href: "#courses" },
      { label: "School Integrated Program (SIP)", href: "#courses" },
      { label: "Pre-Foundation Coaching", href: "#courses" },
    ],
  },
  { label: "Results", href: "#results" },
  { label: "GTSE", href: "#gtse" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];
