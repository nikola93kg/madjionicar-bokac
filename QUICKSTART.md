# 🚀 Quick Start Guide

## Prerequisites Checklist

Before starting, make sure you have:
- [ ] Node.js 18+ installed
- [ ] Code editor (VS Code recommended)
- [ ] Git (optional, for version control)

## Setup Steps (5 minutes)

### 1. Install Dependencies

```bash
cd madjionicar-nextjs
npm install
```

Wait for all packages to install (~2-3 minutes).

### 2. Configure Email Service

#### Option A: Use Resend (Recommended)

1. Go to [resend.com](https://resend.com) and sign up
2. Click "API Keys" → "Create API Key"
3. Copy the key
4. Open `.env.local` and paste:
   ```
   RESEND_API_KEY=re_your_key_here
   ```

#### Option B: Skip Email (Testing Only)

Contact form will show errors, but site will work for testing.

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Test the Site

Check each page:
- ✅ Home page (/)
- ✅ About page (/about)
- ✅ Gallery page (/gallery)
- ✅ Contact page (/contact)

## Optional: Setup reCAPTCHA

1. Visit [Google reCAPTCHA Admin](https://www.google.com/recaptcha/admin)
2. Register new site with **reCAPTCHA v3**
3. Add `localhost` as allowed domain
4. Copy Site Key and Secret Key
5. Add to `.env.local`:
   ```
   NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key
   RECAPTCHA_SECRET_KEY=your_secret_key
   ```

## Deploy to Production

### Vercel (Easiest - 2 minutes)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repo
5. Add environment variables from `.env.local`
6. Click "Deploy"

Done! Your site will be live at `your-project.vercel.app`

### Custom Domain

1. In Vercel dashboard, go to Settings → Domains
2. Add your domain (e.g., `madjionicarbojan.com`)
3. Update DNS records as instructed
4. Update `.env` variable:
   ```
   NEXT_PUBLIC_SITE_URL=https://madjionicarbojan.com
   ```

## Customization Guide

### Update Site Content

Edit `lib/constants.ts`:

```typescript
export const SITE_CONFIG = {
  name: 'Your Name',          // Change here
  email: 'your@email.com',    // Change here
  phone: '+381...',           // Change here
  // ... etc
}
```

### Add/Replace Images

Place images in `public/img/`:
- Hero images: `1.jpg` through `7.jpg`
- Programs: `dr.jpg`, `promo2.JPG`, `tv.jpeg`
- Background: `bck1.jpg`
- About: `1.1.png`

### Modify Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: '#e67e22',      // Your brand color
  'primary-dark': '#d35400',
  // ...
}
```

## Troubleshooting

### Port Already in Use

```bash
# Use different port
npm run dev -- -p 3001
```

### Build Errors

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Email Not Working

1. Check Resend API key is correct
2. Verify domain in Resend dashboard
3. Check browser console for errors

## Need Help?

- 📖 Full documentation: See [README.md](./README.md)
- 🐛 Issues: Check console logs first
- 💬 Support: Contact NMark Designs

## Next Steps

1. ✅ Test contact form with real email
2. ✅ Replace placeholder images with real photos
3. ✅ Update gallery images and videos
4. ✅ Setup reCAPTCHA for spam protection
5. ✅ Deploy to production
6. ✅ Setup custom domain
7. ✅ Test on mobile devices
8. ✅ Submit to Google Search Console

---

**Happy coding! 🎩✨**
