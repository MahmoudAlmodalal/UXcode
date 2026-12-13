# UXCode React Landing Page

A responsive landing page for UXCode, a technical consulting studio. Visitors can explore services and prepare a project enquiry without handing form data to a server.

## Tech Stack
- React
- TypeScript
- Vite
- Tailwind (via CDN in `index.html`)
- Framer Motion
- Lucide React

## Run Locally
1. Install dependencies:
   `npm ci`
2. Start development server:
   `npm run dev`
3. Open:
   the local URL printed by Vite.

## Production Build
1. Build:
   `npm run build`
2. Preview:
   `npm run preview`

## Project Structure
- `App.tsx`: page composition
- `components/`: UI sections and shared components
- `constants.tsx`: content and configuration
- `types.ts`: shared types


## Project enquiry

The contact form prepares a draft using the studio email configured in `constants.tsx`. An explicit link opens the visitor’s email app. The site has no submission backend, does not send the message, and retains form entries only while the page is open. The address is also displayed so visitors can start an email manually.

With the production preview running on port 4173 and Python Playwright/Chromium installed, run `python tests/contact_draft_browser.py`. The test inspects the email draft link without opening it or sending a message.
