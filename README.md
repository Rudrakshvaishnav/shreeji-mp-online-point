# Shri Ji M.P. Online Point

This is the production front-end implementation for **Shri Ji M.P. Online Point (श्री जी M.P. ऑनलाइन पॉइंट)**, an authentic local digital service center located at Ratlam Road, Shivgarh Bus Stand, Madhya Pradesh. 

The website is crafted with a mobile-first approach, prioritizing fast load times, accessible Hindi-first communication, and immediate one-tap contact actions (Call, WhatsApp, and Google Maps Directions).

## Tech Stack
- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Vanilla CSS (CSS Variables for design tokens)
- **Icons:** Lucide React
- **Architecture:** Static Single Page Application (SPA)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```
   The compiled output will be generated in the `dist` folder ready for static hosting (Cloudflare Pages, Vercel, Netlify, or GitHub Pages).

## Project Structure
- `src/components/layout/`: Global layout components (Header, Footer, Mobile Sticky Action Bar).
- `src/components/sections/`: Individual page sections (Hero, PopularServices, Services directory, About, Location, ContactCTA).
- `src/components/ui/`: Reusable UI elements (Buttons, SectionHeadings).
- `src/data/`: Centralized business data and service lists (`clientInfo.js`, `services.js`).
- `public/images/`: Authentic client photography (`shop-board.jpg`, `shop-exterior.jpg`, `shop-interior.jpg`).

## Verified Client Information
- **Business Name:** श्री जी M.P. ऑनलाइन पॉइंट (Shri Ji M.P. Online Point)
- **Location:** रतलाम रोड, शिवगढ़ बस स्टैंड (Ratlam Road, Shivgarh Bus Stand, MP)
- **Phone / WhatsApp:** +91 8827056578
- **Email:** shreejimponline10@gmail.com
- **Google Maps:** [https://maps.app.goo.gl/WKbTGg5fUhDauLs27?g_st=aw](https://maps.app.goo.gl/WKbTGg5fUhDauLs27?g_st=aw)
