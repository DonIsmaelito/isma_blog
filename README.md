# isma_blog

Minimal static site for a research-paper timeline.

## Edit content

- The site lives in `blog/`.
- Add or edit posts in `blog/app.js` by updating the `posts` array.
  Each item supports:
  - `title` (string, required)
  - `date` (YYYY-MM-DD, required)
  - `url` (optional link to the paper/post)
  - `summary` (optional one-liner)
- The UI sorts newest first automatically.
- To create per-paper pages quickly, run:

```bash
node blog/scripts/generate_posts.js
```

This generates `blog/posts/<slug>.html` files based on `blog/posts/template.html`.

## Run locally

Any static server works. On macOS with Python:

```bash
cd blog
python3 -m http.server 5173
# Open http://localhost:5173
```

Or with Node:

```bash
npx serve blog --single --listen 5173
```

## Deploy options

### GitHub Pages (user or project site)

1. Commit and push the repo.
2. In GitHub → Settings → Pages:
   - For a project site, select Branch: `main`, Folder: `/blog`.
   - Save. Your site will be available at a URL like
     `https://<username>.github.io/<repo>/`.

### Automatic deployment via GitHub Actions (recommended)

This repo includes a workflow at `.github/workflows/pages.yml` that publishes the
`blog/` folder to GitHub Pages on every push to `main`.

Steps:

1. In GitHub → Settings → Pages → Build and deployment → Source: choose "GitHub Actions".
2. Push to `main`. The workflow will run and deploy the content of `blog/`.

Optional `gh` CLI to enable Pages-from-Actions:

```bash
# Requires gh auth login
OWNER=$(gh repo view --json owner --jq .owner.login)
REPO=$(gh repo view --json name --jq .name)
gh api repos/$OWNER/$REPO/pages -X PUT -f source.build_type=workflow
```

### Custom domain (e.g., `https://isma.blog` or `https://isma.blog/research`)

1. Buy a domain from a registrar (e.g., Namecheap, Cloudflare Registrar, Google Domains).
2. In GitHub → Settings → Pages → Custom domain, enter your domain.
3. In your DNS provider, add records:
   - Apex domain (`isma.blog`) → A records to GitHub Pages: `185.199.108.153`,
     `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Subdomain (`www.isma.blog`) → CNAME to `<username>.github.io`.
4. Wait for DNS to propagate, then enable HTTPS.

If you prefer a cleaner path like `https://isma.blog/` for the blog root,
deploy the contents of `blog/` as the site root (e.g., a dedicated repo with
only the `blog/` files, or configure Pages Source to point to `/blog`).

To pin the custom domain via code, add a `blog/CNAME` file containing only your
domain (e.g., `isma.blog`). Alternatively, set it in Settings → Pages and GitHub
will create the CNAME file for you on deploy.

### Local custom hostname (dev only)

You can map `https://isma_blog/` for local development by editing `/etc/hosts`:

```bash
sudo sh -c 'echo "127.0.0.1 isma_blog" >> /etc/hosts'
cd blog && python3 -m http.server 80
# Then open http://isma_blog
```

Note: This is local only and not public. For a public site, use Pages + DNS.
