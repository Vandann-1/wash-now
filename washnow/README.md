# Wash Now website

Next.js (App Router), React, TypeScript, Tailwind CSS 4, Lucide icons.
No backend or database. Bookings are sent through WhatsApp.

## Run it
Needs Node.js 20.9 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # writes the finished site to /out

## Put it online
- Vercel or Netlify: import the project; the default Next.js settings work.
- Ordinary hosting: upload the contents of /out. Make sure the host serves
  /services from services.html (most do, or have a "clean URLs" option).

## Where to edit
| What | File |
|---|---|
| Phone, email, address, hours | src/data/business.ts |
| Prices, services, monthly plans | src/data/pricing.ts |
| Areas, FAQ answers, reviews, photos | src/data/content.ts |
| Privacy policy and terms | src/app/privacy-policy, src/app/terms |

## Before launch
1. Confirm the email address (washnow.doorstep@gmail.com).
2. Add your photos to public/images and set the paths in content.ts.
   Then replace public/og.png (1200x630), the picture shown when the link is shared.
3. Mark areas you really serve as `verified: true`.
4. Write your policies for scheduling, missed visits, payment and cancellation,
   then set `confirmed: true` on those FAQ entries and update the terms page.
5. Have the privacy policy and terms reviewed.
6. Check that the old prices (₹2,000 and ₹2,400) are fair to show as earlier prices.
7. Send yourself a test booking from a phone.
