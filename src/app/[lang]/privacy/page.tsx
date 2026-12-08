import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content/dictionary";
import { isLocale } from "@/content/types";
import { alternates } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: getDictionary(lang).privacy.title, alternates: alternates(lang, "/privacy") };
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang).privacy;
  return (
    <article className="page shell narrow">
      <h1>{t.title}</h1>
      <p className="detail">{t.updated}</p>
      {t.sections.map((section) => (
        <section key={section.title}>
          <h2 className="subheading">{section.title}</h2>
          <p className="body">{section.text}</p>
        </section>
      ))}
    </article>
  );
}
