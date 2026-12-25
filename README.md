# my-portafolio

Personal portfolio of Edilio Daciel Escalona Almira, Senior Odoo and Full Stack Developer.
A static, single-page site in English and Spanish:

- English: https://edescalona.github.io/my-portafolio/
- Spanish: https://edescalona.github.io/my-portafolio/es/

Built with [Astro](https://astro.build/) and [Tailwind CSS](https://tailwindcss.com/), and
published on GitHub Pages with GitHub Actions.

## Getting started

Requires Node.js 22.23.4 or later.

```sh
npm install
npm run dev
```

The site opens at `http://localhost:4321/my-portafolio/`.

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the site into `dist/`. |
| `npm run preview` | Serves the built site. Stop it with `npx astro preview stop`. |
| `npm test` | Builds the site and runs the tests. |
| `npx astro check` | Checks the types. |
| `npm run og` | Renders the images shown when the site is shared. |

## Content

The texts are in `src/i18n/en.ts` and `src/i18n/es.ts`. The data shared by both languages is in
`src/data/profile.ts`.

## Deployment

The tests run on every pull request. Merging into `master` publishes the site.

The CV files, the sharing images, Search Console and the repository settings are covered in
[docs/maintenance.md](docs/maintenance.md).
