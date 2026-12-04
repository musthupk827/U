# UYANIS 2026 — Vercel website

A responsive Next.js website for the 4th Edition of UYANIS, the All India Quiz Programme organised by MIC Darul Irshad Academy, Chattanchal, Kasaragod.

## Included
- Cinematic black / fiery-orange design using the supplied UYANIS wordmark
- About, event details and online registration sections
- Registration API with server-side Supabase insert
- Unique registration ID returned after successful submission
- Supabase SQL schema

## Run locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add your Supabase project URL and service-role key.
4. In Supabase SQL Editor, run `supabase/schema.sql`.
5. Run `npm run dev`.

## Deploy to Vercel
1. Create a GitHub repository and upload this project.
2. In Vercel, choose **Add New → Project**, import the GitHub repository, and deploy.
3. In Vercel Project → Settings → Environment Variables, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Redeploy after adding environment variables.

## Important setup notes
- Registration submissions will not be stored until Supabase is configured and the two environment variables are added.
- Keep `SUPABASE_SERVICE_ROLE_KEY` secret. Never prefix it with `NEXT_PUBLIC_`.
- Registrations can be viewed securely in the Supabase Table Editor (`public.registrations`). No public admin dashboard is included in this starter.
- Confirm the final registration categories, eligibility rules, contact details and any fees with the organisers before opening registration publicly.

## Event details currently entered
- Name: UYANIS 2026
- Edition: 4th Edition
- Type: All India Quiz Programme
- Organiser: MIC Darul Irshad Academy
- Venue: Chattanchal, Kasaragod, Kerala
- Date: 22 December 2026
