export const locales = ["es", "ca", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";
export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export type Text = Record<Locale, string>;
export type TextList = Record<Locale, string[]>;
