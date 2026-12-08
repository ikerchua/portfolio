import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { About, Contact, Journey, Projects, Services } from "@/components/Sections";
import { getDictionary } from "@/content/dictionary";
import { profile, socialLinks } from "@/content/profile";
import { isLocale } from "@/content/types";
import { siteUrl } from "@/lib/site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: `${siteUrl}/${lang}`,
    email: `mailto:${profile.email}`,
    jobTitle: t.cv.role,
    address: { "@type": "PostalAddress", addressLocality: profile.city, addressCountry: "ES" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universitat Politècnica de Catalunya" },
    knowsLanguage: ["es", "ca", "en", "de"],
    sameAs: socialLinks().flatMap((link) => link.href ?? []),
  };
  return (
    <>
      {/* "<" is escaped so no content string can close the script element early. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Hero t={t.hero} />
      <About t={t.about} />
      <Projects locale={lang} t={t.projects} />
      <Journey t={t.journey} />
      <Services t={t.services} />
      <Contact locale={lang} t={t.contact} />
    </>
  );
}
