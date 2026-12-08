import { notFound } from "next/navigation";
import Navbar from "@/views/home/Navbar";
import Footer from "@/views/home/Footer";
import ProjectCaseStudy from "@/views/home/ProjectCaseStudy";
import ScrollToTop from "@/views/home/ScrollToTop";
import { projects } from "@/data/projects";
import { SITE_URL, personalData } from "@/data/personalData";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title}: ${project.kind}`;
  return {
    title,
    description: project.tagline,
    alternates: { canonical: `${SITE_URL}/projects/${project.slug}` },
    openGraph: {
      title: `${title} | ${personalData.fullName}`,
      description: project.tagline,
      url: `${SITE_URL}/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="bg-black">
      <Navbar />
      <ProjectCaseStudy project={project} />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
