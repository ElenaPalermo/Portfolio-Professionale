# Elena Kuznetsova — Developer Portfolio

Personal one-page portfolio website with **Elena AI**, an assistant that answers visitors'
questions about the portfolio and compares a job description with it.

## Features

- About, Experience, Skills, Projects, Education, GitHub, Resume and Contact sections
- English and Italian versions, with a CV for each language
- Responsive dark theme, keyboard accessible, respects `prefers-reduced-motion`
- Contact form (Formspree) with client-side validation
- AI assistant: streaming answers from a verified knowledge base, job match analysis,
  rate limits, server-side API key

## Tech stack

- React 19, Vite, JavaScript (ES6+), CSS Modules
- Vercel Functions for `/api/chat`, Claude API (`@anthropic-ai/sdk`)
- Tests with `node --test`, linting with oxlint

## Getting started

Requirements: Node.js 22.12+ and npm.

```bash
npm install       # install dependencies
npm run dev       # site and /api/chat at http://localhost:5173
npm test          # tests, no network and no costs
npm run lint      # check code with oxlint
npm run build     # production build into dist/
npm run preview   # preview the production build
```

The site works without any configuration. To enable the assistant, copy `.env.example`
to `.env.local` and set `AI_API_KEY`. Never commit that file.

## Project structure

```
api/chat.js          Vercel function for the assistant
server/              assistant backend (validation, limits, prompt, LLM provider)
knowledge-base/      verified facts that are not shown on the site
src/components/      layout, sections, ui, assistant
src/data/en, it/     all texts and links
src/hooks/, utils/   React hooks and helpers
public/              CV files, icons, social preview image
tests/               backend and utility tests
docs/                assistant documentation
```

## Updating content

Text and links live in `src/data/`, not in the components. Edit `src/data/en/`, then the
matching translation in `src/data/it/index.js`.

| What | Where |
|---|---|
| Profile, contacts, LinkedIn | `src/data/en/profile.js` |
| Work experience | `src/data/en/experience.js` |
| Projects (`visible: false` hides one) | `src/data/en/projects.js` |
| Skills, education | `src/data/en/skills.js`, `education.js` |
| Screenshots and photo | `src/data/images.js` |
| CV | replace `public/cv/resume.pdf` and `resume-it.pdf` |

The assistant reads the same files, so it stays in step with the site.

## Deployment (Vercel)

1. Push the repository to GitHub and import it in Vercel (framework: Vite,
   build: `npm run build`, output: `dist`).
2. In Settings → Environment Variables set `AI_API_KEY`.
3. Connect Upstash Redis and set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
   Without it the assistant stays disabled on Vercel.
4. Set a monthly spend limit in the Claude Console.

Details, security and privacy notes: [docs/ELENA_AI_ASSISTANT.md](docs/ELENA_AI_ASSISTANT.md).
The development plan is in [NEXT_STEPS.md](NEXT_STEPS.md).
