# Mani Ruchi chef verification portal

A single-page web portal where a home chef applies to join Mani Ruchi:

1. Signs in with a mobile number and OTP.
2. Fills in personal, kitchen, licence, bank and food details.
3. Uploads documents (photo, FSSAI certificate, Aadhaar card, PAN card, cancelled cheque, bank statement, kitchen photos, and optionally address proof and food photos).
4. Pays the one-time registration fee (₹499 + 18% GST = ₹588.82) through Razorpay.
5. Sees the submitted application, the payment receipt and the review status.

Applications appear in the Mani Ruchi admin portal for approval or rejection.

## Files

- `Mani ruchi chef registration portal.html` – the whole portal (HTML, CSS and JavaScript in one file).
- `portal-assets/` – logo and images, plus `serve.js`, a small local web server.

## Run locally

Needs Node.js and the Mani Ruchi backend running on `http://localhost:3000`.

```
node portal-assets/serve.js
```

Then open http://localhost:5180.

## Backend connection

- On `localhost` the portal calls `http://localhost:3000/api`.
- On `maniruchi.com` and `www.maniruchi.com` it calls `https://api.maniruchi.com/api`. The backend must allow those two sites in its CORS settings, with credentials.
- Anywhere else it calls `/api` on the same site.

The `API` constant near the top of the script sets this.

## Where it is published

The portal is published at https://www.maniruchi.com/join/register by the website repository (`Prisim-Enterprise/Mani_Ruchi_Site`), which keeps a copy of this page and its images in its `portal/` folder. After changing the portal here, copy the page and the images there and run that repository's build. Its README has the steps.

The backend needs `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` set for the payment step to work.
