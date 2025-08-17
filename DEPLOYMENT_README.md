DEPLOYMENT & DEMO/PRODUCTION SWITCH GUIDE
----------------------------------------
What I prepared for you:
- middleware.js: protects any /admin path using HTTP Basic Auth (reads ADMIN_USER & ADMIN_PASS from environment variables)
- .env.demo.example: example env file for demo deployment (use test/sandbox keys)
- .env.production.example: example env file for live deployment (use real keys)
- vercel.json: kept minimal for Next.js
- Instructions below to deploy demo and live safely on Vercel.

IMPORTANT SECURITY NOTE (YOU are the admin)
- I did NOT include any real secrets. You MUST set the environment variables in Vercel for each deployment.
- Change ADMIN_PASS to a strong password before going live. Do not use 'changeme' in production.
- Keep PAYSTACK_SECRET and SUPABASE keys private and use Vercel's Environment Variables (Project Settings -> Environment Variables).

Deploying a Demo (preview/staging):
1. Create a new Vercel project (import repository or upload this zip).
2. In Vercel Project -> Settings -> Environment Variables, add variables from .env.demo.example.
   - For demo, use sandbox/test API keys (Paystack test keys).
   - Set ENABLE_ADMIN_BASIC_AUTH=true, ADMIN_USER and ADMIN_PASS to credentials you control.
3. Deploy. Use the Vercel preview URL for testing. That URL is your demo site.
4. Test payments using Paystack test cards and verify webhooks in pages/api/paystack-webhook (or similar).

Switching to Live (production):
1. Create a separate Vercel project or promote the preview to production.
2. In the production project's Environment Variables, set variables from .env.production.example with LIVE keys.
3. IMPORTANT: Change ADMIN_PASS to a STRONG password and keep it secret.
4. Deploy to production. The SITE_MODE is read from SITE_MODE or environment — set SITE_MODE=live for production.
5. Verify everything (payments, webhooks, emails) using live credentials.

Admin Access & Demo Use:
- Admin routes are protected by HTTP Basic Auth provided by middleware.js.
- When you access https://your-site/admin, the browser will prompt for username/password.
- If you prefer an internal UI login or 2FA, we can implement that later; for now Basic Auth protects the admin quickly and works on Vercel edge.

Extra suggestions I applied:
- Minimal vercel.json so Next.js routing works (fixed the 404 issue).
- Kept all assets (logos, components, styles) intact.
- Provided example env files for quick setup and a deployment README with explicit steps.

If you want, I can also:
- Add an admin user CRUD and session-based login (instead of Basic Auth).
- Wire up Sentry for error monitoring and analytics (Google Analytics or Plausible).
- Build a staging workflow to auto-deploy preview branches as demo sites.
