import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mailto } from "@/components/Sections";
import { getDictionary } from "@/content/dictionary";
import { getProject, projects } from "@/content/projects";
import { isLocale } from "@/content/types";
import { alternates } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) return {};
  return { title: project.name, description: project.tagline[lang], alternates: alternates(lang, `/projects/${slug}`) };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) notFound();
  const t = getDictionary(lang).projects;
  const number = projects.indexOf(project) + 1;

  return (
    <article className="page shell">
      <Link className="back" href={`/${lang}#projects`}>
        ← {t.back}
      </Link>
      <p className="plan-number">
        {t.sheet} {String(number).padStart(2, "0")}
      </p>
      <h1>{project.name}</h1>
      <p className="big">{project.tagline[lang]}</p>

      <dl className="title-block title-block-row">
        <div>
          <dt>{t.status}</dt>
          <dd>{project.status[lang]}</dd>
        </div>
        {project.launch && (
          <div>
            <dt>{t.launch}</dt>
            <dd>{project.launch[lang]}</dd>
          </div>
        )}
        <div>
          <dt>{t.stack}</dt>
          <dd>{project.stack.join(", ")}</dd>
        </div>
      </dl>

      <div className="two-col">
        <section>
          <h2 className="subheading">{t.why}</h2>
          <p className="body">{project.problem[lang]}</p>
        </section>
        <section>
          <h2 className="subheading">{t.what}</h2>
          <ul className="features">
            {project.features[lang].map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      </div>

      {project.shots.length > 0 && (
        <section>
          <h2 className="subheading">{t.shots}</h2>
          <ul className={`gallery ${project.shots[0].height > project.shots[0].width ? "gallery-phones" : ""}`}>
            {project.shots.map((shot) => (
              <li key={shot.src}>
                <figure>
                  <Image src={shot.src} alt={shot.alt[lang]} width={shot.width} height={shot.height} sizes="(max-width: 800px) 92vw, 560px" />
                  <figcaption>{shot.alt[lang]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          {project.demoData && <p className="detail">{t.demoData}</p>}
        </section>
      )}

      <div className="actions">
        <a className="button button-solid" href={mailto(`${t.askSubject} ${project.name}`)}>
          {t.ask}
        </a>
        <Link className="button" href={`/${lang}#projects`}>
          {t.back}
        </Link>
      </div>
    </article>
  );
}
