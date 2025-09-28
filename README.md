# SEU CSE Resource Hub — Full MVP

Domain-restricted SEU CSE portal with courses, resources, moderation, and basic API routes.

## Quick start
```bash
npm i        # or pnpm/yarn
cp .env.example .env  # add Google OAuth & DB URL
npm run prisma:generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```

Or just use the runner:

```bash
chmod +x run_seu_cse_hub.sh
./run_seu_cse_hub.sh
```

## Google Auth (NextAuth v5 beta)
- Restricts sign-in to `@seu.edu.bd` via `ALLOWED_EMAIL_DOMAIN`.
- Set `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` in `.env`.

## Notes
- File upload is link-only for now (paste a URL). Add S3 later.
- Moderation page approves/rejects pending resources.
- Course pages show approved resources only.
