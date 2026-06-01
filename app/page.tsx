import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import ExamSelector from "@/components/sections/ExamSelector";
import Courses from "@/components/sections/Courses";
import Results from "@/components/sections/Results";
import Faculty from "@/components/sections/Faculty";
import WhyGravity from "@/components/sections/WhyGravity";
import GTSE from "@/components/sections/GTSE";
import Methodology from "@/components/sections/Methodology";
import Testimonials from "@/components/sections/Testimonials";
import Branches from "@/components/sections/Branches";
import Blog from "@/components/sections/Blog";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ExamSelector />
      <Courses />
      <Results />
      <Faculty />
      <WhyGravity />
      <GTSE />
      <Methodology />
      <Testimonials />
      <Branches />
      <Blog />
      <AdmissionCTA />
    </>
  );
}
