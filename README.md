# Hesham Steel Links
Responsive Next.js landing page with contact links and payment cards with copy-to-clipboard.

Run locally: `npm install` then `npm run dev` (http://localhost:3000).

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel. Next.js settings are detected automatically.
3. Set the optional public environment variables in Vercel:
   - `NEXT_PUBLIC_SITE_URL`: the final HTTPS domain, for example `https://heshamsteel.com`
   - `NEXT_PUBLIC_FACEBOOK_URL`: the factory's public Facebook page
   - `NEXT_PUBLIC_GOOGLE_MAPS_URL`: the factory's public Google Maps link
4. Deploy with the default build command (`npm run build`) and output directory.

Copy `.env.example` to `.env.local` for local configuration. Before publishing, confirm account-holder names and replace generic copy or the hero image if needed.
