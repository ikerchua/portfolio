import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/content/dictionary";
import { profile, socialLinks } from "@/content/profile";
import { projects, toolIndex, type Project } from "@/content/projects";
import type { Locale } from "@/content/types";
import { CopyEmail } from "./CopyEmail";
import { GlyphField } from "./GlyphField";
import { Reveal } from "./Reveal";

export const mailto = (subject: string) => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
export const cvPath = (locale: Locale) => `/cv/iker-francia-bravo-${locale}.pdf`;

function Heading({ index, children, id }: { index: string; children: string; id: string }) {
  return (
    <Reveal className="heading">
      <span className="heading-index" aria-hidden="true">
        {index}
      </span>
      <h2 id={id}>{children}</h2>
      <span className="heading-rule" aria-hidden="true" />
    </Reveal>
  );
}

export function About({ t }: { t: Dictionary["about"] }) {
  return (
    <section id="about" className="section shell" aria-labelledby="about-title">
      <Heading index="01" id="about-title">
        {t.title}
      </Heading>
      <div className="two-col">
        <Reveal>
          <p className="big">{t.lead}</p>
          {t.paragraphs.map((p) => (
            <p key={p} className="body">
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal>
          <dl className="title-block">
            {t.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
      <Reveal className="mat">
        <h3>{t.mat.title}</h3>
        <p className="body">{t.mat.intro}</p>
        <ul>
          {t.mat.records.map((record) => (
            <li key={record.text}>
              <span className="mark">{record.mark}</span>
              <span>{record.text}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function Facts({ project, locale, t }: { project: Project; locale: Locale; t: Dictionary["projects"] }) {
  return (
    <dl className="sheet-facts">
      <div>
        <dt>{t.status}</dt>
        <dd>{project.status[locale]}</dd>
      </div>
      {project.launch && (
        <div>
          <dt>{t.launch}</dt>
          <dd>{project.launch[locale]}</dd>
        </div>
      )}
    </dl>
  );
}

export function Projects({ locale, t }: { locale: Locale; t: Dictionary["projects"] }) {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  return (
    <section id="projects" className="section shell" aria-labelledby="projects-title">
      <Heading index="02" id="projects-title">
        {t.title}
      </Heading>
      <p className="section-lead">{t.lead}</p>

      <ol className="featured">
        {featured.map((project, i) => {
          const portraitShots = project.shots[0].height > project.shots[0].width;
          return (
            <Reveal as="li" key={project.slug} className="plan">
              <div className={`plan-media ${portraitShots ? "plan-media-phones" : ""}`}>
                {project.shots.slice(0, portraitShots ? 3 : 1).map((shot) => (
                  <Image key={shot.src} src={shot.src} alt={shot.alt[locale]} width={shot.width} height={shot.height} sizes={portraitShots ? "(max-width: 900px) 30vw, 200px" : "(max-width: 900px) 92vw, 640px"} />
                ))}
              </div>
              <div className="plan-text">
                <p className="plan-number">
                  {t.sheet} {String(i + 1).padStart(2, "0")}
                </p>
                <h3>{project.name}</h3>
                <p className="body">{project.tagline[locale]}</p>
                <Facts project={project} locale={locale} t={t} />
                <ul className="chips" aria-label={t.stack}>
                  {project.stack.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <Link className="button stretched" href={`/${locale}/projects/${project.slug}`}>
                  {t.open}
                  <span className="sr-only">: {project.name}</span>
                </Link>
              </div>
            </Reveal>
          );
        })}
      </ol>

      <h3 className="subheading">{t.more}</h3>
      <ul className="cards">
        {others.map((project, i) => (
          <Reveal as="li" key={project.slug} className="card">
            <p className="plan-number">
              {t.sheet} {String(featured.length + i + 1).padStart(2, "0")}
            </p>
            <h4>
              <Link className="stretched" href={`/${locale}/projects/${project.slug}`}>
                {project.name}
              </Link>
            </h4>
            <p>{project.tagline[locale]}</p>
            <p className="card-stack">{project.stack.slice(0, 4).join(" · ")}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function Journey({ t }: { t: Dictionary["journey"] }) {
  return (
    <section id="journey" className="section shell" aria-labelledby="journey-title">
      <Heading index="03" id="journey-title">
        {t.title}
      </Heading>
      <ol className="timeline">
        {t.items.map((item) => (
          <Reveal as="li" key={item.what} className={item.when === t.now ? "current" : ""}>
            <span className="when">{item.when}</span>
            <div>
              <h3>{item.what}</h3>
              <p>{item.where}</p>
              {item.detail && <p className="detail">{item.detail}</p>}
            </div>
          </Reveal>
        ))}
      </ol>

      <div className="two-col">
        <Reveal>
          <h3 className="subheading">{t.toolsTitle}</h3>
          <p className="detail">{t.toolsNote}</p>
          {toolIndex().map(({ group, tools }) => (
            <div key={group} className="tool-group">
              <h4>{group}</h4>
              <ul className="chips">
                {tools.map((tool) => (
                  <li key={tool.name} title={tool.usedIn.join(", ")}>
                    {tool.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
        <Reveal>
          <h3 className="subheading">{t.languagesTitle}</h3>
          <dl className="title-block">
            {t.languages.map((language) => (
              <div key={language.name}>
                <dt>{language.name}</dt>
                <dd>{language.level}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function Services({ t }: { t: Dictionary["services"] }) {
  return (
    <section id="services" className="section shell" aria-labelledby="services-title">
      <Heading index="04" id="services-title">
        {t.title}
      </Heading>
      <p className="section-lead">{t.lead}</p>
      <ul className="cards">
        {t.items.map((item) => (
          <Reveal as="li" key={item.name} className="card card-static">
            <h3>{item.name}</h3>
            <p>{item.text}</p>
          </Reveal>
        ))}
      </ul>
      <h3 className="subheading">{t.stepsTitle}</h3>
      <ol className="steps">
        {t.steps.map((step, i) => (
          <Reveal as="li" key={step.name}>
            <span className="step-number" aria-hidden="true">
              {i + 1}
            </span>
            <h4>{step.name}</h4>
            <p>{step.text}</p>
          </Reveal>
        ))}
      </ol>
      <div className="actions">
        <a className="button button-solid" href={mailto(t.subject)}>
          {t.cta}
        </a>
        <p className="detail">{t.note}</p>
      </div>
    </section>
  );
}

export function Contact({ locale, t }: { locale: Locale; t: Dictionary["contact"] }) {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <GlyphField />
      <div className="shell contact-inner">
        <Heading index="05" id="contact-title">
          {t.title}
        </Heading>
        <p className="big">{t.lead}</p>
        <p className="email">
          <a href={mailto(t.subject)}>{profile.email}</a>
        </p>
        <div className="actions">
          <a className="button button-solid" href={mailto(t.subject)}>
            {t.write}
          </a>
          <CopyEmail email={profile.email} label={t.copy} done={t.copied} />
          <a className="button" href={cvPath(locale)} download>
            {t.cv}
          </a>
        </div>
        <ul className="socials">
          {socialLinks().map((link) => (
            <li key={link.id}>
              {link.href ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer me">
                  <span>{link.label}</span>
                  <small>{link.handle}</small>
                </a>
              ) : (
                <span className="social-soon">
                  <span>{link.label}</span>
                  <small>{t.soon}</small>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer({ locale, t }: { locale: Locale; t: Dictionary["footer"] }) {
  return (
    <footer className="site-footer shell">
      <span>© 2026 {profile.name}</span>
      <span>{t.drawn}</span>
      <Link href={`/${locale}/privacy`}>{t.privacy}</Link>
      <span aria-hidden="true">{t.sheet}</span>
    </footer>
  );
}
