// Plain HTML the build writes into each page's #root, before the app's script loads. Search
// engines read links from the HTML they first receive and only later, if at all, run the
// JavaScript that draws the gallery; without this, no icon page was ever discovered. The
// block is `hidden`: people see the app, which replaces it on mount, so there is no flash and
// no layout shift. No React and no Vite APIs: vite.config.ts imports this module.
import type { DocSection } from "./docs";
import type { MetaIcon } from "./page-meta";
import type { Route } from "./routes";

export interface BodyContext {
  /** The site's base path, ending with a slash: /nudge-icons/. */
  base: string;
  /** Every icon variant on the site, in the gallery's order. */
  icons: readonly MetaIcon[];
  docs: readonly DocSection[];
}

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const link = (href: string, text: string) => `<a href="${escape(href)}">${escape(text)}</a>`;
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

/** `heart-filled` and `heart-half` belong to `heart`. */
const baseName = (id: string) => id.replace(/-(filled|half)$/, "");

export function pageBody(route: Route, { base, icons, docs }: BodyContext): string {
  const iconHref = (id: string) => `${base}icons/${id}`;
  const docHref = (slug: string) => `${base}docs/${slug}`;
  const docLinks = list(docs.map((d) => link(docHref(d.slug), d.title)));

  if (route.page === "gallery") {
    return [
      "<h1>nudge-icons: animated line icons for React and Vue</h1>",
      "<p>Each icon has its own small motion, made with CSS only.</p>",
      "<h2>Docs</h2>",
      docLinks,
      "<h2>Icons</h2>",
      list(icons.map((i) => link(iconHref(i.id), i.id))),
    ].join("");
  }
  if (route.page === "icon") {
    const icon = icons.find((i) => i.id === route.name);
    if (!icon) return "";
    const variants = icons.filter((i) => baseName(i.id) === baseName(icon.id) && i.id !== icon.id);
    return [
      `<h1>${escape(icon.id)}</h1>`,
      `<p>${escape(icon.motion.description)}.</p>`,
      variants.length > 0
        ? `<h2>Variants</h2>${list(variants.map((v) => link(iconHref(v.id), v.id)))}`
        : "",
      `<p>${link(base, "All icons")}</p>`,
      "<h2>Docs</h2>",
      docLinks,
    ].join("");
  }
  if (route.page === "doc") {
    const doc = docs.find((d) => d.slug === route.slug);
    if (!doc) return "";
    return [
      `<h1>${escape(doc.title)}</h1>`,
      `<p>${escape(doc.description)}</p>`,
      "<h2>Docs</h2>",
      docLinks,
      `<p>${link(base, "All icons")}</p>`,
    ].join("");
  }
  return "";
}
