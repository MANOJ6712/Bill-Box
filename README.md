# Bill Box

A responsive local demonstration of a personal financial command centre. The dashboard is immediately interactive: bills can be stored/deleted, spending and budget runway recalculate, EMI payments can be marked paid, and settings/theme/report feedback is truthful about local vs. external actions.

## Run locally

1. Copy `.env.example` to `.env.local` and fill values when connecting services.
2. Run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.

## Architecture handoff

- `app/page.tsx` is a polished client demonstration layer; move its state into protected Server Actions as the authenticated app is wired.
- `prisma/schema.prisma` is normalized by user and defines Bills, attachments, categories, budgets, warranties, expiries, EMI schedules/payments, Telegram connections, and deduplicated notification history. Run `npx prisma migrate dev --name init` after PostgreSQL is configured.
- Upload files from a server action after MIME/size validation, then persist an attachment URL. Do not expose Cloudinary or Supabase secrets in the browser.
- Quick Capture accepts JPG, PNG, WEBP, and PDF documents. Its **Analyze locally (demo)** control fills clearly marked, editable suggestions for merchant/place, title, purchase date, total, category, and possible product details. It does not claim live OCR. `app/api/ocr/route.ts` is the server-only Google Vision/Textract integration seam: authenticate, validate type/size, invoke the provider with server credentials, return candidates, then require user review before persisting.
- `app/api/telegram/test/route.ts` explicitly refuses sending when the server-only bot token is absent. A daily protected cron should query pending EMI payments at 2 days and on due date, create a unique `Notification.dedupeKey`, send via Bot API, and mark `sentAt` only after success.
- Authentication is deliberately an integration handoff in this local-first demonstration. Add Auth.js with a Prisma adapter and authorize every resource query with the session `userId`.

## Verification scope

The UI works without external accounts. PostgreSQL persistence, file storage, Auth.js sessions, and live Telegram delivery require configured services and secrets; controls announce that state instead of pretending those operations succeeded.
