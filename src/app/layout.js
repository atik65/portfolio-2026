import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import CustomRootProvider from "@/providers/CustomRootProvider";
import { SITE_URL, personalData } from "@/data/personalData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const description =
  "Full-stack software engineer with 3+ years building production platforms: consular booking, expo stall sales, healthcare marketplaces and CRMs. Next.js, React, NestJS, FastAPI, PostgreSQL.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${personalData.fullName} | Software Engineer (Full-stack, Next.js)`,
    template: `%s | ${personalData.fullName}`,
  },
  description,
  alternates: { canonical: "/" },
  keywords: [
    "Software Engineer",
    "Full-stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "NestJS",
    "FastAPI",
    "PostgreSQL",
    "Bangladesh",
  ],
  authors: [{ name: personalData.fullName, url: SITE_URL }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: personalData.fullName,
    title: `${personalData.fullName} | Software Engineer`,
    description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalData.fullName,
  url: SITE_URL,
  image: `${SITE_URL}/images/my_avatar.webp`,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Soft Valley", url: "https://softvalley.net" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Asia Pacific" },
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  email: personalData.email,
  sameAs: [personalData.github, personalData.linkedin],
  knowsAbout: ["Next.js", "React", "TypeScript", "NestJS", "FastAPI", "PostgreSQL", "System design"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased bg-background text-on-surface font-body selection:bg-primary/30 selection:text-primary overflow-x-hidden`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <CustomRootProvider>{children}</CustomRootProvider>
      </body>
    </html>
  );
}
