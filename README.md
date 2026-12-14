# FABU Memorial Daycare — Website

Website for FABU Memorial Daycare, Bakoteh, The Gambia. Built with **Next.js** (App Router + TypeScript).

## Run it on your computer

```bash
npm install      # first time only
npm run dev      # then open http://localhost:3000
```

## Edit the content

Almost everything is in **`lib/site.ts`**:

| What | Where in `lib/site.ts` |
|---|---|
| Phone, WhatsApp number, email, hours | `SITE` |
| Programs (Infant, Toddler, Preschool) | `PROGRAMS` |
| "Why choose us" | `FEATURES` |
| Daily routine | `ROUTINE` |
| Gallery photos | `GALLERY` |
| Parent testimonials | `TESTIMONIALS` |
| Registration documents | `DOCUMENTS`, `DAILY_ITEMS` |
| FAQ | `FAQS` |

Page layout lives in `app/page.tsx`, colours and styling in `app/globals.css` (top of the file).

### Before going live
1. Put the **real phone and WhatsApp numbers** in `SITE` (WhatsApp = digits only, e.g. `2207123456`).
2. Replace the **placeholder testimonials** with real quotes from parents (with permission).
3. Add **photos**: put them in `public/images/` and set `src: "/images/your-photo.jpg"` in `GALLERY`.
4. Check the opening hours, ages and fees text match how the daycare actually runs.

## How the enrollment form works
No server needed: when a parent submits the form, it opens WhatsApp with all their details pre-filled, ready to send to the daycare's number.

## Put it online (free)
Easiest: push this folder to GitHub, then import it at [vercel.com](https://vercel.com) — it detects Next.js automatically.
