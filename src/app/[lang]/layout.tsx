import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Sections";
import { getDictionary } from "@/content/dictionary";
import { profile } from "@/content/profile";
import { isLocale, locales } from "@/content/types";
import { alternates, siteUrl } from "@/lib/site";
import "../globals.css";

const sans = IBM_Plex_Sans({ variable: "--font-sans-src", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"] });
const mono = IBM_Plex_Mono({ variable: "--font-mono-src", subsets: ["latin", "latin-ext"], weight: ["400", "500"] });

/**
 * Runs before first paint: applies the stored theme (light is the default by design) and, on the home
 * page, hides what the intro is about to animate so the finished page does not flash first.
 * The timeout is a safety net in case the app bundle never loads.
 */
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{
if(localStorage.getItem('theme')==='dark')d.dataset.theme='dark';
if(/^\\/(es|ca|en)\\/?$/.test(location.pathname)&&!location.hash&&sessionStorage.getItem('intro-seen')!=='1'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
d.classList.add('intro');setTimeout(function(){d.classList.remove('intro')},4000)}}catch(e){}})()`;

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#f3f0e7" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.title, template: `%s · ${profile.name}` },
    description: meta.description,
    authors: [{ name: profile.name }],
    alternates: alternates(lang, ""),
    openGraph: { type: "website", locale: lang, title: meta.title, description: meta.description, url: `/${lang}`, siteName: profile.name, images: [{ url: "/og.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: ["/og.png"] },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          {t.nav.skip}
        </a>
        <Header locale={lang} t={t.nav} theme={t.theme} language={t.language} />
        <main id="main">{children}</main>
        <Footer locale={lang} t={t.footer} />
      </body>
    </html>
  );
}
