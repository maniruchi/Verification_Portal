# Mani Ruchi chef verification portal

A single-page web portal where a home chef applies to join Mani Ruchi:

1. Signs in with a mobile number and OTP.
2. Fills in personal, kitchen, licence, bank and food details.
3. Uploads documents (photo, FSSAI certificate, ID proof, address proof, bank proof, kitchen and food photos).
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

On `localhost` the portal calls `http://localhost:3000/api`. Anywhere else it calls `/api` on the same site, so in production it must be served from the same domain as the backend API (or the `API` constant near the top of the script changed).

The backend needs `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` set for the payment step to work.
