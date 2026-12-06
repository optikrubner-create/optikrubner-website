const path = require("node:path");
const markdownIt = require("markdown-it");

const md = markdownIt({ html: true, breaks: false, linkify: false });

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/bilder": "bilder" });
  eleventyConfig.addPassthroughCopy({ "src/videos": "videos" });
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });

  // Sprache, Vorlage und Adresse ergeben sich aus dem Ordner (src/de oder src/it)
  const sprache = (d) => (d.page.inputPath.includes("/it/") ? "it" : "de");
  eleventyConfig.addGlobalData("layout", "seite.njk");
  eleventyConfig.addGlobalData("eleventyComputed", {
    lang: (d) => sprache(d),
    permalink: (d) => {
      if (d.permalink === false) return false;
      const slug = d.page.fileSlug;
      const pre = sprache(d) === "it" ? "/it/" : "/";
      return slug === "index" || slug === "de" || slug === "it" ? pre : `${pre}${slug}/`;
    },
  });
  eleventyConfig.addCollection("seiten_de", (api) => api.getFilteredByGlob("src/de/*.md"));
  eleventyConfig.addCollection("seiten_it", (api) => api.getFilteredByGlob("src/it/*.md"));

  // Texte aus dem Editor: HTML oder Markdown werden beide unterstützt.
  eleventyConfig.addFilter("inhalt", (text) => {
    if (!text) return "";
    const t = String(text).trim();
    let html = /^</.test(t) ? t : md.render(t);
    // Externe Links in neuem Tab öffnen
    html = html.replace(/<a href="(https?:\/\/[^"]+)"(?![^>]*target=)/g, '<a href="$1" target="_blank" rel="noopener"');
    return html;
  });

  eleventyConfig.addFilter("zeilen", (text) =>
    String(text || "")
      .split("\n")
      .map((z) => z.replace(/&/g, "&amp;").replace(/</g, "&lt;"))
      .join("<br>")
  );

  // Helle Akzentfarbe (z. B. Gelb) braucht dunkle Schrift
  eleventyConfig.addFilter("hell", (hex) => {
    const m = String(hex || "").match(/^#?([0-9a-f]{6})$/i);
    if (!m) return false;
    const n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return 0.299 * r + 0.587 * g + 0.114 * b > 190;
  });

  eleventyConfig.addFilter("tel", (nr) => "tel:" + String(nr || "").replace(/[^+\d]/g, ""));
  eleventyConfig.addFilter("wa", (nr) => "https://wa.me/" + String(nr || "").replace(/\D/g, "").replace(/^00/, ""));

  eleventyConfig.addFilter("youtubeId", (url) => {
    const m = String(url || "").match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
    return m ? m[1] : null;
  });

  eleventyConfig.addFilter("sortiert", (seiten) =>
    [...(seiten || [])].sort((a, b) => (a.data.reihenfolge || 0) - (b.data.reihenfolge || 0))
  );

  // Gegenstück der Seite in der anderen Sprache finden
  eleventyConfig.addFilter("uebersetzung", (seiten, id) => {
    const s = (seiten || []).find((p) => p.data.id === id);
    return s ? s.url : null;
  });

  // Alle Links relativ machen, damit die Seite unter jeder Adresse funktioniert
  // (Vorschau, GitHub Pages und später www.optikrubner.it).
  eleventyConfig.addTransform("relativ", function (content) {
    const out = this.page.outputPath;
    if (!out || !out.endsWith(".html")) return content;
    const dir = path.posix.dirname(this.page.url.endsWith("/") ? this.page.url + "index.html" : this.page.url);
    const rel = (abs) => {
      let r = path.posix.relative(dir, abs.split(/[?#]/)[0]) || ".";
      if (abs.endsWith("/") && !r.endsWith("/")) r += "/";
      if (r === "./" || r === "") r = "./";
      // Für die Vorschau ohne Webserver: Ordner-Links direkt auf index.html zeigen lassen
      if (process.env.VORSCHAU && r.endsWith("/")) r += "index.html";
      return r + (abs.match(/[?#].*$/) || [""])[0];
    };
    return content
      .replace(/(href|src|poster|data-src|data-bild)="(\/(?!\/)[^"]*)"/g, (m, a, u) => `${a}="${rel(u)}"`)
      .replace(/url\((['"]?)(\/(?!\/)[^)'"]*)\1\)/g, (m, q, u) => `url(${q}${rel(u)}${q})`);
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
};
