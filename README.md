# dominhtien.cv — Personal CV (Laravel + React)

A responsive bilingual (Vietnamese / English) CV website with browser-based PDF export.

- **Backend:** Laravel 12 — serves the page and holds the CV copy in `lang/vi/cv.php` and `lang/en/cv.php`.
- **Frontend:** React 19 + Vite (`laravel-vite-plugin`, `@vitejs/plugin-react`).

## Project structure
| Path | Purpose |
| --- | --- |
| `routes/web.php` | `GET /` → `CvController` |
| `app/Http/Controllers/CvController.php` | Loads both languages and renders `resources/views/app.blade.php` |
| `resources/views/app.blade.php` | HTML shell; passes translations to React via `window.__CV__` |
| `resources/js/app.jsx` | React entry point |
| `resources/js/components/` | One component per section (Header, Hero, About, Experience, Skills, Projects, Contact, Footer) |
| `resources/scss/` | SCSS styles: `app.scss` entry, `abstracts/` (variables, mixins, breakpoints), `base/` (reset, A4 print), `layout/`, `components/`, `sections/` (one partial per section) |
| `lang/{vi,en}/cv.php` | All translatable CV text |

## Requirements
PHP 8.2+, Composer, Node.js 20+.

## Setup
```bash
composer install
cp .env.example .env
php artisan key:generate
npm install
```

## Develop
```bash
php artisan serve   # http://localhost:8000
npm run dev         # Vite dev server with React hot reload (in another terminal)
```

## Build for production
```bash
npm run build
```

## Test
```bash
php artisan test
```

## Before publishing
- Edit text in `lang/vi/cv.php` and `lang/en/cv.php` (company name, dates, previous role, skills, projects).
- Edit contact links in `resources/js/components/Contact.jsx` (`your.email@example.com`, `your-username`).
- Skill tags / project stacks live in `resources/js/components/Skills.jsx` and `Projects.jsx`.
- Verify every statement before sharing with recruiters. Add real metrics and project outcomes where possible.

## Export PDF
Click **Tải CV PDF / Download PDF** in the top navigation, or use your browser's Print > Save as PDF. The print stylesheet formats the page for A4.

## Deploy to Cloudflare (Workers static assets)
Cloudflare's build machines have no PHP, so the site is built on GitHub Actions and only the static output is uploaded:

```bash
npm run export      # = vite build + php artisan cv:export  → dist/
```

- `wrangler.jsonc` tells Wrangler to upload `dist/` to the Worker `curriculum-vitae` (must match the name in the dashboard).
- `.github/workflows/ci-cd.yml` runs, for every pull request to `master`:
  1. **lint** — `vendor/bin/pint --test`
  2. **phpunit** — `php artisan test`
  3. **compare** — builds `dist/` from `master` and from the PR, then posts the difference (CV text, markup, asset sizes) as a PR comment (`.github/scripts/compare-dist.php`)

  After review, the PR is merged by hand. The resulting push to `master` runs lint → phpunit → **deploy** (`npm run export` + `wrangler deploy`).
  Required repository secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
- `master` is protected by a ruleset: changes only via pull request with 1 approving review, and `lint`, `phpunit`, `compare` must pass.
- Disconnect the Git build in the Cloudflare dashboard (Worker → Settings → Build), otherwise it runs a second, failing build.

Manual deploy from your machine: `npm run export && npx wrangler deploy`.
