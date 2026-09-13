import Navbar from "@/views/home/Navbar";
import Hero from "@/views/home/Hero";
import About from "@/views/home/About";
import MyServices from "@/views/home/MyServices";
import MyDevelopementProcess from "@/views/home/MyDevelopementProcess";
import FeaturedWorks from "@/views/home/FeaturedWorks";
import Skills from "@/views/home/Skills";
import ProfessionalExperience from "@/views/home/ProfessionalExperience";
import EducationAchievements from "@/views/home/EducationCertification";
import Contact from "@/views/home/Contact";
import Footer from "@/views/home/Footer";
import ScrollToTop from "@/views/home/ScrollToTop";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <MyServices />
      <MyDevelopementProcess />
      <FeaturedWorks />
      <Skills />
      <ProfessionalExperience />
      <EducationAchievements />
      <Contact />
      <Footer />
      <ScrollToTop />
    </>
  );
}
