# Mađioničar Bojan - Next.js Website

Modern, production-ready Next.js website for professional magician Bojan Bogdanović, featuring server-side rendering, TypeScript, Tailwind CSS, and full SEO optimization.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Forms:** Formik + Yup validation
- **Email:** Resend API
- **Security:** Google reCAPTCHA v3
- **Effects:** Vanilla Tilt, Animate.css

## 📋 Features

- ✅ **Modern Architecture:** Server Components, Client Components where needed
- ✅ **SEO Optimized:** Metadata API, JSON-LD structured data, sitemap, robots.txt
- ✅ **AI Optimized:** Clear content structure, FAQ schema, entity-focused copy
- ✅ **Responsive Design:** Mobile-first, fully responsive across all devices
- ✅ **Contact Form:** Formik validation, reCAPTCHA v3, email via Resend
- ✅ **Gallery:** Masonry layout with lightbox, video embeds
- ✅ **Animations:** Parallax backgrounds, tilt effects, smooth transitions
- ✅ **Accessibility:** Semantic HTML, ARIA labels, keyboard navigation
- ✅ **Performance:** Optimized images, lazy loading, minimal JS bundle

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Resend API key (for email functionality)
- Google reCAPTCHA v3 keys (optional, for spam protection)

### 1. Install Dependencies

```bash
cd madjionicar-nextjs
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your keys:

```env
# Resend API Key (Required for contact form)
RESEND_API_KEY=re_your_resend_api_key_here

# Contact Email (where form submissions go)
CONTACT_EMAIL=markovic755@gmail.com

# reCAPTCHA v3 Keys (Optional but recommended)
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key_here
RECAPTCHA_SECRET_KEY=your_secret_key_here

# Site URL (for production)
NEXT_PUBLIC_SITE_URL=https://madjionicarbojan.com
```

### 3. Setup Resend (Email Service)

1. Sign up at [resend.com](https://resend.com)
2. Verify your domain (e.g., `madjionicarbojan.com`)
3. Get your API key from the dashboard
4. Add the API key to `.env.local`

**Important:** Update the `from` email in `lib/email.ts` to use your verified domain:

```typescript
from: 'kontakt@madjionicarbojan.com', // Change to your verified domain
```

### 4. Setup Google reCAPTCHA v3 (Optional)

1. Go to [Google reCAPTCHA Admin](https://www.google.com/recaptcha/admin)
2. Register a new site with reCAPTCHA v3
3. Add your domain to allowed domains
4. Copy Site Key and Secret Key
5. Add both keys to `.env.local`

### 5. Add Images

Copy your images to the `public/img` directory:

```
public/
├── img/
│   ├── 1.jpg, 2.jpg, ... 7.jpg  (hero images)
│   ├── dr.jpg                    (dečiji rođendani)
│   ├── promo2.JPG                (promocije)
│   ├── tv.jpeg                   (TV emisije)
│   ├── 1.1.png                   (about page)
│   ├── bck1.jpg                  (background)
│   ├── gallery/                  (gallery images)
│   └── fav/                      (favicon files)
```

## 🚦 Running the Project

### Development Mode

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
madjionicar-nextjs/
├── app/
│   ├── layout.tsx              # Root layout with SEO
│   ├── page.tsx                # Home page
│   ├── about/page.tsx          # About page
│   ├── gallery/page.tsx        # Gallery page
│   ├── contact/page.tsx        # Contact page
│   ├── not-found.tsx           # Custom 404
│   ├── api/contact/route.ts    # Contact form API
│   └── globals.css             # Global styles
├── components/
│   ├── layout/                 # Header, Footer, PageLayout
│   ├── sections/               # HeroSection, ProgramsSection, etc.
│   ├── ui/                     # Reusable UI components
│   └── forms/                  # ContactForm
├── lib/
│   ├── constants.ts            # Site constants
│   ├── seo.ts                  # SEO utilities
│   ├── email.ts                # Email service
│   ├── validations.ts          # Form validation
│   └── utils.ts                # Helper functions
├── types/
│   └── index.ts                # TypeScript types
├── public/
│   ├── img/                    # Images and assets
│   ├── sitemap.xml             # Generated sitemap
│   └── robots.txt              # Robots file
└── tailwind.config.ts          # Tailwind configuration
```

## 🎨 Customization

### Update Site Content

Edit `lib/constants.ts` to update:
- Site name, tagline, description
- Contact information
- Social media links
- Programs/services
- FAQ items
- Gallery images

### Modify Styles

- **Global styles:** `app/globals.css`
- **Tailwind config:** `tailwind.config.ts`
- **Component styles:** Use Tailwind classes or CSS modules

### Add New Pages

1. Create `app/new-page/page.tsx`
2. Add route to `lib/constants.ts` NAV_LINKS
3. Generate metadata using `generateMetadata()` helper

## 🔒 Security Features

- ✅ Server-side form validation
- ✅ reCAPTCHA v3 spam protection
- ✅ Rate limiting (5 requests/minute)
- ✅ Input sanitization
- ✅ CORS protection
- ✅ XSS prevention

## 📊 SEO & AIO Strategy

### Implemented SEO Features

- ✅ Next.js Metadata API
- ✅ Canonical URLs
- ✅ Open Graph tags
- ✅ Twitter cards
- ✅ JSON-LD structured data:
  - Organization
  - LocalBusiness
  - WebSite
  - FAQPage
  - Person
- ✅ Semantic HTML
- ✅ Image alt texts
- ✅ Sitemap.xml
- ✅ Robots.txt

### AI Optimization (AIO)

- Clear H1/H2/H3 hierarchy
- Answer-first content structure
- FAQ blocks with schema
- Entity-focused naming
- Internal linking strategy
- Structured sections
- Mobile-optimized content

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

Works with any Node.js hosting:
- Netlify
- AWS Amplify
- DigitalOcean
- Self-hosted

## 🐛 Troubleshooting

### Contact Form Not Working

- Check Resend API key in `.env.local`
- Verify domain in Resend dashboard
- Check browser console for errors
- Verify email settings in `lib/email.ts`

### Images Not Loading

- Ensure images exist in `public/img/`
- Check file paths in `lib/constants.ts`
- Update `next.config.js` domains for external images

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

## 📞 Support

For issues or questions:
- **Developer:** NMark Designs - [nmarkdesigns.com](https://nmarkdesigns.com/)
- **Client:** Mađioničar Bojan - [Contact](mailto:bojanmadjionicar97@gmail.com)

## 📝 License

© 2026 Mađioničar Bojan. All rights reserved.

---

**Built with ❤️ by [NMark Designs](https://nmarkdesigns.com/)**
