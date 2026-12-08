import { describe, expect, it } from "vitest";
import { pageBody } from "./page-body";

const ctx = {
  base: "/nudge-icons/",
  icons: [
    { id: "bell", motion: { name: "ring", description: "The bell swings" } },
    { id: "bell-filled", motion: { name: "ring", description: "The bell swings" } },
    { id: "heart", motion: { name: "beat", description: "The heart beats twice" } },
  ],
  docs: [{ slug: "styling", title: "Styling", description: "Size & colour." }],
};

describe("pageBody", () => {
  it("links every icon and doc from the gallery, so crawlers find them without JS", () => {
    const html = pageBody({ page: "gallery" }, ctx);
    expect(html).toContain('<a href="/nudge-icons/icons/bell">bell</a>');
    expect(html).toContain('<a href="/nudge-icons/icons/bell-filled">bell-filled</a>');
    expect(html).toContain('<a href="/nudge-icons/icons/heart">heart</a>');
    expect(html).toContain('<a href="/nudge-icons/docs/styling">Styling</a>');
  });

  it("gives an icon page its motion and links to its other variants, not to unrelated icons", () => {
    const html = pageBody({ page: "icon", name: "bell" }, ctx);
    expect(html).toContain("<h1>bell</h1>");
    expect(html).toContain("<p>The bell swings.</p>");
    expect(html).toContain('href="/nudge-icons/icons/bell-filled"');
    expect(html).not.toContain('href="/nudge-icons/icons/heart"');
    expect(html).toContain('<a href="/nudge-icons/">All icons</a>');
  });

  it("escapes text", () => {
    expect(pageBody({ page: "doc", slug: "styling" }, ctx)).toContain("<p>Size &amp; colour.</p>");
  });

  it("writes nothing for a missing page", () => {
    expect(pageBody({ page: "not-found" }, ctx)).toBe("");
    expect(pageBody({ page: "icon", name: "nope" }, ctx)).toBe("");
  });
});
