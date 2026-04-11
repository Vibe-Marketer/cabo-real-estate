# Enrique Vazquez — Luxury Real Estate Website

A luxury real estate website for Enrique Vazquez / Oceanside Realty Group in Los Cabos, Mexico.

Built with Next.js, Tailwind CSS, and TypeScript.

**Live property listings** sync from [Oceanside Los Cabos](https://enriquevazquez.oceansideloscabos.com) every 2 hours.  
**YouTube videos** sync from Enrique's channel every 6 hours.

---

## Quick Start (Get It Live in 5 Minutes)

You have two options to deploy this site. Both are free.

### Option A: Deploy with Vercel (Recommended)

1. **Go to** [vercel.com](https://vercel.com) and sign in with your GitHub account
2. **Click** "Add New Project"
3. **Import** the `cabo-real-estate` repository from GitHub
4. **Click** "Deploy" — that's it

Vercel will build and deploy the site automatically. You'll get a live URL like `cabo-real-estate.vercel.app` within ~60 seconds.

**To connect your custom domain** (e.g., `enriquevazquez.com`):
- In your Vercel project, go to Settings > Domains > Add your domain
- Update your DNS to point to Vercel (they'll show you exactly what to change)

### Option B: Deploy with Claude Desktop

If you have [Claude Desktop](https://claude.ai/download) installed:

1. Open Claude Desktop
2. Tell Claude:

> "I have a Next.js website at https://github.com/Vibe-Marketer/cabo-real-estate that I need to deploy to Vercel. Walk me through it step by step."

Claude will handle the entire process for you.

---

## Optional: YouTube API Key (Show Most-Viewed Videos)

By default, the site shows the 3 most recent YouTube videos. To show the **most-viewed** videos instead:

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create a project > Enable "YouTube Data API v3" > Create an API key
3. In Vercel: Settings > Environment Variables > Add:
   - Name: `YOUTUBE_API_KEY`
   - Value: your API key
4. Redeploy

This is free (uses ~12 of 10,000 daily quota units).

---

## What's Included

| Section | Description |
|---------|-------------|
| **Hero** | Full-screen with Cabo scenic photo, headline, CTAs |
| **About** | Enrique's bio, $30M+ career stats, credentials |
| **Properties** | 6 featured listings synced from Oceanside (links to full listings) |
| **Neighborhoods** | Pedregal, Quivira, Diamante, Cabo Bello, San Jose, Tourist Corridor |
| **Testimonials** | 7 client reviews with carousel navigation |
| **Videos** | Latest YouTube videos with thumbnails |
| **Contact** | Phone numbers, email, WhatsApp, lead capture form |
| **WhatsApp** | Floating green button (always visible) |

## SEO

- JSON-LD structured data (RealEstateAgent, LocalBusiness, WebSite)
- Open Graph and Twitter card meta tags
- Cabo San Lucas + Los Cabos luxury real estate keyword targeting
- Semantic HTML with proper heading hierarchy
- Mobile-first responsive design

## Tech Stack

- **Next.js 16** (App Router, Server Components, ISR)
- **Tailwind CSS v4** (custom luxury theme)
- **TypeScript**
- **Playfair Display** + **DM Sans** (Google Fonts, self-hosted)

## Contact Info on the Site

- MX: +52 (624) 141-7513
- US: +1 (916) 587-7585
- Email: enrique@oceansideloscabos.com
- WhatsApp: wa.me/526241417513
- YouTube: @enriquevazquezrealestate
- Instagram: @themostinterestingincabo
