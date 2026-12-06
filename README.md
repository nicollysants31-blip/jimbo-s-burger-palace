# Jimbo’s Burger Palace

Create a modern, high-converting, mobile-first restaurant website for "Jimbo's Hamburger Palace" in New York City (Harlem & Bronx locations), completely redesigning and upgrading the experience of jimboshamburgers.com.

GOAL & FIXES TO SOLVE:

1. NO EXTERNAL REDIRECTS FOR ORDERS: Instead of sending customers away to a third-party DoorDash page when they click "Order Online", build a clean, native interactive online ordering experience directly inside the website (Menu browsing by category -> Add to Cart -> Slide-out Cart Drawer -> Location Selection -> Pickup or Delivery Checkout flow with instant order confirmation). Keep third-party delivery badges only as subtle secondary options in the footer.

2. FULLY WORKING CONTACT & LOCATIONS EXPERIENCE: Fix the broken "Contact" navigation link (no 404 errors or looping back to home). Create a dedicated, functional Contact & Locations section/page with:

   - Interactive Location Selector / Cards for Harlem & Bronx branches (including the Bronx location at ZIP 10454, phone numbers, opening hours, and embedded Google Maps links).

   - A working Contact & Catering Inquiry Form (Name, Email, Phone, Location dropdown, Inquiry Type: General / Catering / Feedback, Message, and instant success confirmation state).

DESIGN & VISUAL IDENTITY:

- Aesthetic: Classic NYC neighborhood burger joint meets modern fast-casual brand. Bold, appetizing, clean, and trustworthy.

- Color Palette: Warm off-white/cream background (#FAF7F2), deep charcoal text (#1A1A1A), signature diner red (#D62828) for primary CTAs ("Order Direct", "Add to Order"), and warm mustard/amber (#F77F00) accents.

- Typography: Bold, impactful display headings paired with clean, highly readable sans-serif body text.

SECTIONS TO INCLUDE:

1. Sticky Top Navigation Bar: Brand logo, Menu, Order Online (opens interactive menu/cart), Locations, Catering, and Contact (smooth scroll or working route — zero broken links), plus a live Cart button with item count badge.

2. Hero Section: Strong headline celebrating classic NYC smashed burgers, breakfast platters & shakes since day one, clear "Order Direct & Save" primary CTA button, "View Full Menu" secondary CTA, and high-quality appetizing burger photography.

3. Interactive Menu & Direct Ordering System:

   - Category filter tabs: Signature Burgers, Breakfast & Platters, Chicken & Sandwiches, Sides & Fries, Shakes & Drinks.

   - Clean item cards with realistic NYC diner pricing, descriptions, dietary/popular badges, customization options (cheese, extra patty, combo), and instant "+ Add to Order" buttons.

4. Why Order Direct Banner: Highlight fast pickup, fresh off the grill preparation, and no inflated third-party app fees.

5. Locations & Hours Grid: Clear cards for NYC locations (Manhattan/Harlem & Bronx) with addresses, phone click-to-call buttons, and daily hours.

6. Working Contact & Catering Section: Clean form with real validation and instant confirmation feedback.

7. Footer: Quick links (all functional), hours, phone numbers, and social links.

Ensure every single button, navigation link, modal, cart drawer, and form works smoothly with realistic placeholder data and high-contrast, responsive UI across desktop and mobile.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c5a0eeff-9995-44b6-964f-0e715a1dad50).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
