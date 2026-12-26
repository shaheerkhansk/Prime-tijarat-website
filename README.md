# Prime Tijarat website

A responsive, multi-page B2B tin-packaging website built with vanilla JavaScript and Vite. It is intentionally lightweight and easy to run in Replit.

## Requirements
- Node.js 18+ (Replit's Node environment is suitable)
- Internet connection for Google Fonts and externally hosted photography

## Run locally or in Replit
1. Import this project folder or its ZIP into Replit.
2. Open the Shell.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the web preview.

## Build for deployment
- Run `npm run build`.
- The production website is generated in the `dist/` folder.
- Run `npm run preview` to preview the production build.

## Before publishing
Edit `src/config.js` and replace:
- `phoneDisplay`
- `phoneE164`
- `email`
- `whatsappNumber`
- `location` if you want a more specific public location

The contact and quote forms validate the fields and then prepare a WhatsApp message or an email. They do not store submissions or send anything to a server. Configure a WhatsApp number or email address in `src/config.js` before launch.

## Pages
- `/` Home
- `/about` About
- `/products` Products
- `/food-grade` Food-grade packaging
- `/non-food-grade` Non-food-grade packaging
- `/custom-packaging` Custom packaging
- `/industries` Industries
- `/capabilities` Manufacturing capabilities
- `/contact` Contact
- `/quote` Request a quote

Navigation uses hash-based routes, so all pages are served by the same static entry point.

## Accuracy notes
Product imagery is illustrative and loaded from Unsplash. Replace it with approved Prime Tijarat product and factory photography before launch. No certifications, capacities, client names, technical specifications or performance claims have been invented. Confirm all food-contact suitability and technical specifications for each application before making a customer-facing claim.
