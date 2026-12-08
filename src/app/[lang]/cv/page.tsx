import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Portrait } from "@/components/Portrait";
import { cvPath } from "@/components/Sections";
import { getDictionary } from "@/content/dictionary";
import { profile } from "@/content/profile";
import { projects, toolIndex } from "@/content/projects";
import { isLocale } from "@/content/types";
import { alternates, siteUrl } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/cv">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: getDictionary(lang).cv.title, alternates: alternates(lang, "/cv") };
}

/** Printable résumé; `npm run cv` turns it into the downloadable PDFs. */
export default async function CvPage({ params }: PageProps<"/[lang]/cv">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <article className="cv">
      <a className="button cv-download" href={cvPath(lang)} download>
        {t.cv.download}
      </a>
      <header className="cv-head">
        <div>
          <h1>{profile.name}</h1>
          <p className="cv-role">{t.cv.role}</p>
          <ul className="cv-contact">
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>{profile.city}</li>
            <li>
              <a href={profile.linkedin}>linkedin.com/in/ikerfrancia</a>
            </li>
            <li>
              <a href={profile.github}>github.com/ikerchua</a>
            </li>
            <li className="cv-web">
              <a href={`${siteUrl}/${lang}`}>
                {t.cv.web}: {siteUrl.replace(/^https?:\/\//, "")}
              </a>
            </li>
          </ul>
        </div>
        <Portrait alt={t.hero.portraitAlt} figure="" />
      </header>

      <section>
        <h2>{t.cv.profile}</h2>
        <p>
          {t.about.lead} {t.about.paragraphs[1]}
        </p>
      </section>
      <section>
        <h2>{t.cv.projects}</h2>
        <ul className="cv-list">
          {projects.slice(0, 5).map((project) => (
            <li key={project.slug}>
              <strong>{project.name}</strong>. {project.tagline[lang]} <span>{project.stack.slice(0, 5).join(", ")} · {project.status[lang]}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{t.cv.education}</h2>
        <ul className="cv-list">
          {t.journey.items.map((item) => (
            <li key={item.what}>
              <strong>{item.when}</strong> · {item.what}, {item.where}
            </li>
          ))}
        </ul>
      </section>
      <div className="cv-cols">
        <section>
          <h2>{t.cv.tools}</h2>
          {toolIndex().map(({ group, tools }) => (
            <p key={group}>
              <strong>{group}:</strong> {tools.map((tool) => tool.name).join(", ")}
            </p>
          ))}
        </section>
        <section>
          <h2>{t.cv.languages}</h2>
          <p>{t.journey.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}</p>
          <h2>{t.cv.sport}</h2>
          <ul className="cv-list">
            {t.about.mat.records.map((record) => (
              <li key={record.text}>
                <strong>{record.mark}</strong> · {record.text}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
