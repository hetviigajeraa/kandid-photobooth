# The Kandid Photobooth

[![checks](https://github.com/hetviigajeraa/kandid-photobooth/actions/workflows/checks.yml/badge.svg)](https://github.com/hetviigajeraa/kandid-photobooth/actions/workflows/checks.yml)

The website of an event photobooth business: what the booth does, what it costs, and a four-step booking enquiry.

**Client project** · [Live site](https://kandid-photobooth.pages.dev/)

![Home page](docs/screenshots/home.webp)

## The brief

A photobooth is bought on feeling, but an enquiry needs practical details: date, venue, package, guest count. The site had to feel like the prints themselves, playful and personal, and still get a visitor to a complete enquiry without a long form.

## The solution

- **The brand carries the page.** Photo strips, polaroids, hand-drawn icons and script lettering on the client's pink and red
- **Booking in four short steps:** event, package, contact details, review
- **A strip maker in the Studio:** take or add photos, choose a layout, frame, filter and caption, and save the strip
- **Pages:** Home, Studio, Events, Experiences, Packages, Gallery, Contact and booking
- **Seasonal details** that change through the year, with a pause control for moving effects
- **Accessibility basics:** a skip link, image descriptions, and less motion when the device asks for it

| Packages | Phone |
|---|---|
| ![Packages](docs/screenshots/packages.webp) | <img src="docs/screenshots/home-mobile.webp" alt="Home page on a phone" width="240"> |

## What is not connected yet

- Enquiries are saved in the visitor's own browser. **Nothing is sent** to the business; the site shows a preview of the email instead.
- The admin page is a **preview without a login** and works on the same browser data.

Both need a backend before the enquiry form can take real bookings.

## Tech stack

React 19 · TypeScript · Vite 6 · Tailwind CSS 4 · Motion · GSAP ScrollTrigger · React Router 7 · Cloudflare Pages

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type check, then production build
```

Business details, packages, prices and questions are in `src/data/site.ts`, and images in `src/data/images.ts`. The host must serve `index.html` for every route.

## Ownership and credits

- Designed and built by **Hetvi Gajera** for The Kandid Photobooth. Published with the client's permission.
- The Kandid name, logo and brand assets belong to the client.
- Lifestyle photography is placeholder imagery from [Unsplash](https://unsplash.com). Fonts are from Google Fonts.

**All rights reserved.** Please ask before reusing any part of this project.

[Portfolio](https://hetvi-gajera.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/hetvi-gajera-687953258/) · [GitHub](https://github.com/hetviigajeraa)
