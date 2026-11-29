# Supabase (campus-mind-mvp)

Pieces this website repo owns in the `campus-mind-mvp` project. No secrets live here; the function reads `RESEND_API_KEY` from Supabase secrets (already set for `request-join`).

- `migrations/20261129_create_syllabus_signups.sql`: the `syllabus_signups` table (RLS on, no public access).
- `functions/syllabus-signup/index.ts`: receives the Home page syllabus form, saves the sign-up, alerts stephen@campusmind.io. Deployed with Verify JWT off; only accepts requests from campusmind.org (and Grigora preview).

- `migrations/20261129_create_cap_applications.sql`: the `cap_applications` table (RLS on, no public access; `status` column for tracking: new, replied, accepted, declined).
- `functions/cap-apply/index.ts`: receives the Campus Advisory Panel form, saves it, emails the applicant a confirmation (reply-to info@) and alerts stephen@ (reply-to the applicant).

Step 2 for the syllabus form (to do): email the statement PDF from Supabase Storage to the person and set `statement_sent_at`. Needs the PDF and a postal address for the email footer.
