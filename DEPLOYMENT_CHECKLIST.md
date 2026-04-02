# 📋 Pre-Deployment Checklist

Use this checklist before deploying to production.

## Content & Assets

- [ ] All images copied to `public/img/` directory
- [ ] Hero images (1.jpg - 7.jpg) added
- [ ] Program images (dr.jpg, promo2.JPG, tv.jpeg) added
- [ ] Background image (bck1.jpg) added
- [ ] About page image (1.1.png) added
- [ ] Gallery images added to `public/img/gallery/`
- [ ] Favicon files added to `public/img/fav/`
- [ ] All image paths verified in `lib/constants.ts`

## Configuration

- [ ] Updated `SITE_CONFIG` in `lib/constants.ts`
  - [ ] Site name and tagline
  - [ ] Contact email and phone
  - [ ] Site URL
- [ ] Updated `SOCIAL_LINKS` with correct URLs
- [ ] Updated `PROGRAMS` with accurate descriptions
- [ ] Updated `BIOGRAPHY_TEXT` with client's bio
- [ ] Updated `FAQ_ITEMS` with relevant questions
- [ ] Updated `GALLERY_IMAGES` array
- [ ] Updated `VIDEO_GALLERY` with real YouTube IDs

## Email Configuration

- [ ] Resend account created
- [ ] Domain verified in Resend
- [ ] API key added to environment variables
- [ ] Updated `from` email in `lib/email.ts` to verified domain
- [ ] Tested contact form in development
- [ ] Contact email address confirmed

## reCAPTCHA Setup

- [ ] Google reCAPTCHA site registered
- [ ] Site key added to environment variables
- [ ] Secret key added to environment variables
- [ ] Production domain added to allowed domains
- [ ] Tested spam protection

## Environment Variables

Production `.env` file must include:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_EMAIL=markovic755@gmail.com
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key
RECAPTCHA_SECRET_KEY=your_secret_key
NEXT_PUBLIC_SITE_URL=https://madjionicarbojan.com
```

## SEO & Analytics

- [ ] Updated metadata in all pages
- [ ] Verified sitemap.xml generation
- [ ] Checked robots.txt settings
- [ ] JSON-LD schemas verified
- [ ] Open Graph images created
- [ ] Google Search Console setup (post-deployment)
- [ ] Google Analytics added (if needed)
- [ ] Bing Webmaster Tools setup (optional)

## Testing

### Functionality
- [ ] All pages load correctly
- [ ] Navigation works (desktop + mobile)
- [ ] Mobile menu opens/closes properly
- [ ] Contact form submits successfully
- [ ] Form validation working
- [ ] Success/error messages display
- [ ] Gallery lightbox works
- [ ] Video embeds play
- [ ] Parallax effects working
- [ ] Tilt card effects working
- [ ] All links work (internal + external)

### Responsive Design
- [ ] Tested on mobile (320px - 480px)
- [ ] Tested on tablet (768px - 1024px)
- [ ] Tested on desktop (1200px+)
- [ ] Tested on ultra-wide (1920px+)

### Browsers
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

### Performance
- [ ] Lighthouse score > 90
- [ ] Images optimized
- [ ] No console errors
- [ ] Fast page load times

## Security

- [ ] Environment variables not committed to Git
- [ ] `.gitignore` properly configured
- [ ] reCAPTCHA verified and working
- [ ] Rate limiting tested
- [ ] Form inputs sanitized
- [ ] No sensitive data exposed in client code

## Accessibility

- [ ] All images have alt text
- [ ] Forms have proper labels
- [ ] Keyboard navigation works
- [ ] Color contrast meets WCAG AA
- [ ] Screen reader tested (optional)

## Production Build

- [ ] `npm run build` succeeds without errors
- [ ] `npm run type-check` passes
- [ ] `npm run lint` passes with no errors
- [ ] Production build tested locally
- [ ] Error pages work (404)

## Deployment

### Pre-Deploy
- [ ] Code pushed to Git repository
- [ ] Environment variables ready
- [ ] Domain DNS configured (if custom domain)
- [ ] SSL certificate ready (handled by Vercel)

### Deploy Steps
- [ ] Project deployed to Vercel/hosting
- [ ] Environment variables added to platform
- [ ] Production URL verified
- [ ] Custom domain connected (if applicable)
- [ ] SSL working (HTTPS)

### Post-Deploy
- [ ] Smoke test all pages in production
- [ ] Test contact form in production
- [ ] Verify email delivery
- [ ] Check analytics tracking (if added)
- [ ] Submit sitemap to Google Search Console
- [ ] Monitor error logs for 24 hours

## Documentation

- [ ] README.md reviewed
- [ ] QUICKSTART.md available
- [ ] Client handoff document prepared
- [ ] Credentials documented securely
- [ ] Maintenance instructions provided

## Client Handoff

- [ ] Demo site walkthrough completed
- [ ] Admin access credentials provided
- [ ] Content update instructions given
- [ ] Support contact information shared
- [ ] Maintenance agreement discussed

---

## Emergency Rollback Plan

If critical issues found post-deployment:

1. Revert to previous deployment in Vercel
2. Check error logs for issues
3. Fix issues in development
4. Re-test thoroughly
5. Re-deploy

## Support Contacts

- **Developer:** NMark Designs - [nmarkdesigns.com](https://nmarkdesigns.com/)
- **Hosting:** Vercel Support
- **Email Service:** Resend Support
- **Domain:** [Your domain registrar]

---

**Deployment Date:** _______________

**Deployed By:** _______________

**Production URL:** _______________

**Notes:**

_______________________________________________

_______________________________________________

_______________________________________________
