# TopLarper 🎭

Stay in character or get exposed.

## Deploy in 10 minutes (free)

### Step 1 — GitHub
1. Go to github.com and create a free account
2. Click **New repository**
3. Name it `toplarper`, make it **Public**, click Create
4. Click **uploading an existing file**
5. Upload all three files:
   - `vercel.json`
   - `api/judge.js`
   - `public/index.html`
   
   (keep the folder structure — `api/` and `public/` as folders)
6. Click **Commit changes**

### Step 2 — Vercel
1. Go to vercel.com and sign up with your GitHub account
2. Click **Add New Project**
3. Import your `toplarper` repository
4. Click **Deploy** (default settings are fine)

### Step 3 — Add your API key
1. In Vercel, go to your project → **Settings** → **Environment Variables**
2. Add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your key from console.anthropic.com
3. Click **Save**
4. Go to **Deployments** → click the three dots on the latest → **Redeploy**

### Step 4 — Custom domain (optional, ~$10/yr)
1. Buy `toplarper.gg` on Namecheap or Cloudflare
2. In Vercel → Settings → Domains → add your domain
3. Follow the DNS instructions

## Get your Anthropic API key
1. Go to console.anthropic.com
2. Sign up / log in
3. Click **API Keys** → **Create Key**
4. Copy it — you'll only see it once

## Cost estimate
- Vercel hosting: **free**
- Anthropic API: **~$2-8/month** depending on players
- Domain: **~$10/year** (optional)

## Monetization ideas
- Google AdSense on the results page
- "Remove ads" premium tier ($2.99/mo)
- Sponsored personas ("Can you larp as a [Brand] employee?")
