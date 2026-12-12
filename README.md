# China–Global Connect · V0.1 research site

An independent, **static research prototype**. English UI. Six sections, research agendas and two locally processed free tools.

## Quick preview

Open `index.html` in a browser. All main links are relative and work locally. The optional web font requires internet; the fallback is Arial.

## Deploy free to GitHub Pages

1. Create a **public** repository named `china-global-connect` on your own GitHub account (not the LinkedTours business repository).
2. Upload **all contents of this folder** to the repository root, including `.github/workflows/deploy.yml`, `.nojekyll`, `assets`, `scripts`, `tools` etc. Preserve directory structure. Do not upload `site/` as a nested folder.
3. In GitHub repo **Settings → Pages**, select **Source: GitHub Actions**. Commit to `main`; the provided workflow publishes the site.
4. Check **Actions** for the deployment result. Default URL: `https://YOUR_USERNAME.github.io/china-global-connect/`.
5. Before making the site public, replace the placeholder `REPLACE_WITH_PUBLIC_EMAIL` in `exchange/index.html` with a real **public research inbox** (URI encode as appropriate); review actual name, disclosures and project working name.
6. Set `Settings → Secrets and variables → Actions → Variables → SITE_URL` **only if** you later use a custom site URL, e.g., `https://example.org`. Add a `CNAME` file and configure domain DNS separately if required.
7. After deployment check links, mobile layout, tool validation, generated `sitemap.xml`, `robots.txt`; verify with Search Console only if desired.

**No GitHub credentials or private tokens should be shared.**

## Content honesty

- `research/r01.html` ... `r06.html` are **research agendas** explicitly labeled `planned`.
- There is no fabricated interview, market statistic, organization endorsement or live update.
- Data schemas under `data/` are future-ready and initially empty.
- There is no working subscription or server-side feedback form.
- Client-side tools do not make network requests from user entries, do not use localStorage and do not create accounts.
- GitHub may collect normal hosting access logs; an external Google Fonts request is used for typography. Change to system fonts if you require strict no-external-resource delivery.

## Updating research

Write a researched Markdown document in `content/reports/` after verification. **The static V0.1 does not automatically render Markdown**: add a corresponding HTML report page to `research/` and update its JSON `status`, `published_at`, source references, and footer links as part of the editorial workflow. A content-generation step can be added in V0.2 without changing file IDs.

## Future API contracts (not implemented)

- `GET /api/reports`
- `GET /api/organizations`
- `POST /api/feedback`
- `POST /api/members`
- `POST /api/opportunities`

These are planned interface sketches, not live endpoints. Member accounts, brokerage and paid services are out of scope.

## Limitations and professional context

GitHub Pages is suitable for personal/public research, not the hosting of an actual commercial transaction platform or SaaS. Verify rights and applicable work authorization before turning it into sustained commercial lead generation or paid intermediary services. Do not import employer private records or publish personal contacts.
