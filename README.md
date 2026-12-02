# my-portafolio

Personal portfolio of Edilio Daciel Escalona Almira, built with Astro and Tailwind CSS.
It is a static, single-page site in English and Spanish:

- English: https://edescalona.github.io/my-portafolio/
- Spanish: https://edescalona.github.io/my-portafolio/es/

## Requirements

Node.js 22.23.4 or later (the GitHub Actions build uses Node 24) and npm.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Installs the dependencies. |
| `npm run dev` | Starts the dev server at `http://localhost:4321/my-portafolio/`. |
| `npm run build` | Builds the site into `dist/`. |
| `npm run preview` | Serves `dist/` at `http://localhost:4321/my-portafolio/`. Stop it with `npx astro preview stop`. |
| `npx astro check` | Type-checks the components and the content files. |
| `npm test` | Builds the site and runs the checks in `tests/` against `dist/`. |

## Updating the content

- `src/data/profile.ts`: data shared by both languages (name, email, links, OCA figures).
- `src/i18n/en.ts` and `src/i18n/es.ts`: every text of the page, one file per language. Both
  follow the `Content` type in `src/i18n/types.ts`, so `npx astro check` fails if one language
  misses a field.

Paths in the content files are written without the `/my-portafolio` base; the components add it.

## CV downloads

The download buttons serve `public/cv/CV_EDILIO_ESCALONA_ALMIRA_EN_WEB.pdf` (English) and
`public/cv/CV_EDILIO_ESCALONA_ALMIRA_WEB.pdf` (Spanish). These are web copies of the CVs exported
from FlowCV: the phone number is replaced by the portfolio URL. The originals, with the phone
number, never go into this repository.

After every new FlowCV export:

1. Run `make_web_cv.py`, which is kept outside this repository next to the original PDFs:
   `python3 scripts/make_web_cv.py`. It prints `OK` for each PDF, or the reason it failed and
   leaves no copy for that PDF.
2. Copy the two `_WEB` files it writes into `public/cv/`.
3. Check that the courses in the PDFs still match the ones in `src/i18n/`.

## URL and base path

GitHub Pages serves this repository as a project site, so the URL carries the repository name:
`https://edescalona.github.io/my-portafolio/`. That is where the `/my-portafolio` base comes from.
If the repository is renamed, three places change with it:

- `base` in `astro.config.mjs`;
- `site` in `src/data/profile.ts`;
- the portfolio URL in `make_web_cv.py`, followed by a new run of the script.

## Deployment

`.github/workflows/deploy.yml` builds the site with `withastro/action` and publishes it with
`actions/deploy-pages` on every push to `master`. It can also be started by hand from the
Actions tab.

First deployment, on `edescalona/my-portafolio`:

1. In Settings → Pages, set Source to "GitHub Actions".
2. Push the branch and open a pull request against `master`.
3. Merge the pull request; the workflow publishes the site.
