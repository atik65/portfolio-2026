import Navbar from "@/views/home/Navbar";
import Hero from "@/views/home/Hero";
import FeaturedWorks from "@/views/home/FeaturedWorks";
import EngineeringDepth from "@/views/home/EngineeringDepth";
import ProfessionalExperience from "@/views/home/ProfessionalExperience";
import Skills from "@/views/home/Skills";
import About from "@/views/home/About";
import EducationAchievements from "@/views/home/EducationCertification";
import GithubActivity from "@/views/home/GithubActivity";
import Contact from "@/views/home/Contact";
import Footer from "@/views/home/Footer";
import ScrollToTop from "@/views/home/ScrollToTop";
import { getContributions } from "@/lib/githubContributions.mjs";

export const revalidate = 86400; // refresh GitHub contributions daily

export default async function Home() {
  const contributions = await getContributions("atik65");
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
      <GithubActivity contributions={contributions} />
      <Contact />
      <Footer />
      <ScrollToTop />
    </>
  );
}
