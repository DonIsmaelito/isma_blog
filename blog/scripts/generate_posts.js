/*
  Optional helper to generate per-paper static pages from the `posts` array.
  Usage (node):
    node blog/scripts/generate_posts.js
  This reads blog/app.js in-process, builds a small HTML page per post with
  the template, and writes them to blog/posts/<slug>.html
*/

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const postsDir = path.join(root, "posts");

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

// Load posts by executing app.js in a sandboxed way (very simple parse)
const appJs = fs.readFileSync(path.join(root, "app.js"), "utf8");
const match = appJs.match(/const posts = ([\s\S]*?);\n\]/);
if (!fs.existsSync(postsDir)) fs.mkdirSync(postsDir, { recursive: true });

let posts;
try {
  // Fallback: eval a small snippet to get `posts` (trusted local file)
  // eslint-disable-next-line no-eval
  eval(appJs + "\n;globalThis.__POSTS__ = posts;");
  posts = globalThis.__POSTS__ || [];
} catch (e) {
  console.error(
    "Could not read posts from app.js. Edit manually or ensure posts array exists."
  );
  process.exit(1);
}

const template = fs.readFileSync(path.join(postsDir, "template.html"), "utf8");

for (const p of posts) {
  const slug = slugify(p.title);
  const html = template
    .replace("<title>Paper Template</title>", `<title>${p.title}</title>`)
    .replace(
      '<h1 id="paper-title">Paper Title</h1>',
      `<h1 id="paper-title">${p.title}</h1>`
    );

  const outPath = path.join(postsDir, `${slug}.html`);
  fs.writeFileSync(outPath, html);
  console.log("Wrote", outPath);
}
