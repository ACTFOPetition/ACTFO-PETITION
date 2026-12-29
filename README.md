# ACTFO — America, Chill the Fuck Out

This source project preserves the ACTFO website design and connects the petition form and live counter to Supabase through private Netlify Functions.

## Included

- Existing ACTFO pages, branding, fonts and Earth artwork.
- Petition form with name, email address, country/territory and consent.
- One signature per normalized email address (case-insensitive).
- Private signature storage; email addresses are not exposed through public table access.
- Live signature count from Supabase.
- The 100,000,000 goal is a milestone, not a cap: the progress meter continues beyond it.
- Netlify Functions in `netlify/functions/`.
- Supabase setup/migration SQL in `supabase/schema.sql`.

## Supabase setup

The guided setup already created `public.signatures` with these columns: `id`, `full_name`, `email`, `country`, `created_at`.

1. In Supabase, open **SQL Editor**.
2. Open `supabase/schema.sql` from this ZIP, copy all its contents, paste into a new SQL query and click **Run**.
3. This adds a case-insensitive unique email index and removes the public insert/read policies created in the earlier setup. It keeps the table private.

The form does **not** send email verification, as requested. It prevents reuse of the same email address, but cannot prove that each signature represents a unique human. A person could submit multiple different email addresses.

## Netlify environment variables

In the Netlify site settings, add these environment variables:

- `SUPABASE_URL` = the Project URL shown in Supabase.
- `SUPABASE_SECRET_KEY` = the Supabase **Secret key** (`sb_secret_...`) from Project Settings → API Keys.

Keep the secret key private. Never put it in browser code, GitHub source, or a variable beginning with `VITE_`. The code also accepts the older `SUPABASE_SERVICE_ROLE_KEY` variable name if you already configured that.

After adding environment variables, trigger a new production deploy.

## Deploy

This is a source ZIP, not a prebuilt static-site ZIP. Netlify must build the project and package its Functions.

- Node.js 24
- Build command: `vite build`
- Publish directory: `dist/client`
- Functions directory: `netlify/functions`

Deploy through a connected Git repository or the Netlify CLI. Do not upload this source ZIP as if it were the finished `dist` folder.

## Privacy and abuse prevention

- Email addresses are stored privately and are not returned by the public functions.
- No email verification is performed.
- The form includes a basic honeypot, but production abuse protection/rate limiting should be added before broad promotion.
- Publish a complete privacy notice identifying the data controller, purpose, legal basis, retention period and contact details.
- Do not announce that the petition is accepting live signatures until a real submission and duplicate-email test have both succeeded.
