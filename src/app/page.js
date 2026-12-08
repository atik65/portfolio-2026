import Navbar from "@/views/home/Navbar";
import Hero from "@/views/home/Hero";
import FeaturedWorks from "@/views/home/FeaturedWorks";
import EngineeringDepth from "@/views/home/EngineeringDepth";
import ProfessionalExperience from "@/views/home/ProfessionalExperience";
import Skills from "@/views/home/Skills";
import About from "@/views/home/About";
import EducationAchievements from "@/views/home/EducationCertification";
import Contact from "@/views/home/Contact";
import Footer from "@/views/home/Footer";
import ScrollToTop from "@/views/home/ScrollToTop";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedWorks />
      <EngineeringDepth />
      <ProfessionalExperience />
      <Skills />
      <About />
      <EducationAchievements />
      <Contact />
      <Footer />
      <ScrollToTop />
    </>
  );
}
