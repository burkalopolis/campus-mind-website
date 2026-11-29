# Supabase (campus-mind-mvp)

Pieces this website repo owns in the `campus-mind-mvp` project. No secrets live here; the function reads `RESEND_API_KEY` from Supabase secrets (already set for `request-join`).

- `migrations/20261129_create_syllabus_signups.sql`: the `syllabus_signups` table (RLS on, no public access).
- `functions/syllabus-signup/index.ts`: receives the Home page syllabus form, saves the sign-up, alerts stephen@campusmind.io. Deployed with Verify JWT off; only accepts requests from campusmind.org (and Grigora preview).

Step 2 (to do): email the statement PDF from Supabase Storage to the person and set `statement_sent_at`. Needs the PDF and a postal address for the email footer.
