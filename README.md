# ACTFO — America, Chill the Fuck Out

A responsive petition website built with Vite, Netlify Functions and Supabase.

## Included
- Responsive ACTFO landing page and petition form.
- Full name, email address, country/territory and consent fields.
- One signature per normalized email address (enforced by a database unique index).
- Public signature counter without exposing signatories or email addresses.
- Private Supabase access through Netlify Functions.
- Success, duplicate-email and validation messages.

## 1. Supabase setup
1. Open your Supabase project.
2. Go to **SQL Editor** and create a new query.
3. Copy the full contents of `supabase/schema.sql` into the editor.
4. Click **Run**.
5. Open **Project Settings → API Keys** (or **API**) and copy:
   - Project URL
   - `service_role` / secret key

The service role key is secret. Do not share it or add it to frontend code.

## 2. Netlify environment variables
In Netlify, open the ACTFO site and go to **Site configuration → Environment variables**.
Add these two variables:

| Name | Value |
|---|---|
| `SUPABASE_URL` | Your Supabase Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role/secret key |

Save the variables and trigger a new deploy.

## 3. Deploy through GitHub
This project is configured for Netlify:
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

Upload these project files to the GitHub repository connected to Netlify. Netlify will build and publish automatically after the commit.

## 4. Local preview (optional)
Requires Node.js:
```bash
npm install
npm run dev
```

## Important security note
The browser never receives the Supabase service role key. The public site can submit a signature and read only the total count through Netlify Functions. Individual names, countries and email addresses are not exposed through a public table policy.

## Before opening the petition publicly
Submit a test signature, then try the same email address again. The second attempt should be rejected. Check that the public counter increases only once. Also add an appropriate privacy notice and contact information for the petition operator.

<!-- Redeploy after Supabase configuration update -->
