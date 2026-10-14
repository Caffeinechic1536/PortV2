# Khushi Surti

Portfolio site of Khushi Surti, a Computer Engineering student working in AI and machine learning.

## Run it

Requires Node.js 20.9+ and pnpm 11.20.0.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

`RESEND_API_KEY` is only needed if the contact form should send email. Leave it empty and the rest of the site still runs.

## Where the content lives


| File                    | What it is                                |
| ----------------------- | ----------------------------------------- |
| `src/data/config.ts`    | Name, role, email, site URL, social links |
| `src/data/constants.ts` | Skills, experience, education             |
| `src/data/projects.tsx` | Project cards and descriptions            |
| `src/content/blogs/`    | Notes                                     |




## Checks

```bash
pnpm lint
pnpm typecheck
```

