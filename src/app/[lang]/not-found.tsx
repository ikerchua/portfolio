"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getDictionary } from "@/content/dictionary";
import { defaultLocale, isLocale } from "@/content/types";

export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const locale = params.lang && isLocale(params.lang) ? params.lang : defaultLocale;
  const t = getDictionary(locale).notFound;
  return (
    <div className="page shell narrow">
      <h1>{t.title}</h1>
      <p className="body">{t.text}</p>
      <Link className="button" href={`/${locale}`}>
        {t.home}
      </Link>
    </div>
  );
}
