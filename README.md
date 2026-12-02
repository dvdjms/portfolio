# David James — Portfolio

Personal portfolio site at [david-james.net](https://david-james.net), built with React and [Vite](https://vite.dev).

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` (or `npm run dev`) | Runs the dev server at http://localhost:3000 |
| `npm test` | Runs the tests once with Vitest |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built `dist/` locally |
| `npm run deploy` | Builds, then publishes `dist/` to the `gh-pages` branch |

`public/CNAME` is copied into every build, so deploying keeps the custom domain.

## Where things live

- `src/constants/index.jsx` — the page content: about text, experience, skills and projects
- `src/components/` — one component per section
- `src/modal/Modal.jsx` — the project detail dialog and screenshot carousel
- `src/assets/` — images, icons and videos
