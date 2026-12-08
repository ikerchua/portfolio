/**
 * Single source for contact data. Phone and birth date are deliberately absent: the site is
 * public and neither helps a recruiter or a buyer more than an email does.
 *
 * Instagram and X: write the username (without @) and the link appears on its own.
 */
export const profile = {
  name: "Iker Francia Bravo",
  email: "ikerchuafb@gmail.com",
  city: "Barcelona",
  linkedin: "https://www.linkedin.com/in/ikerfrancia/",
  github: "https://github.com/ikerchua",
  instagram: "",
  x: "",
};

export type SocialLink = { id: string; label: string; href: string | null; handle: string | null };

export function socialLinks(source = profile): SocialLink[] {
  const handle = (value: string) => value.trim().replace(/^@/, "");
  const optional = (id: string, label: string, base: string, value: string): SocialLink => {
    const user = handle(value);
    return { id, label, href: user ? `${base}${encodeURIComponent(user)}` : null, handle: user ? `@${user}` : null };
  };
  return [
    { id: "linkedin", label: "LinkedIn", href: source.linkedin, handle: "in/ikerfrancia" },
    { id: "github", label: "GitHub", href: source.github, handle: "ikerchua" },
    optional("instagram", "Instagram", "https://www.instagram.com/", source.instagram),
    optional("x", "X", "https://x.com/", source.x),
  ];
}
