# Nomad Journey

**Discover Mongolia. Find your journey.**

A responsive travel-platform prototype built with semantic HTML, custom CSS and browser JavaScript. No build step, account, supplier connection or secret is required to preview it.

## Run locally

Serve the project root with any static file server:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. A static host such as GitHub Pages, Netlify or Vercel can deploy the same files from the repository root.

## GitHub Pages

The `.github/workflows/pages.yml` workflow publishes `index.html`, `styles.css` and `app.js` to GitHub Pages after changes reach `main`. For this repository, the expected public URL is <https://gegee033012-cyber.github.io/nomad-journey1/>. The first deployment requires GitHub Actions to finish successfully; publishing does not change repository visibility.

## Working prototype features

- Search and browse 15 destination guides; save favourites locally and open destination details.
- Match and compare concept itineraries; preview (not submit) a tour enquiry.
- Browse mapped destinations, selected city landmarks, and live named OpenStreetMap features near Ulaanbaatar; request an external Google Maps route and see an explicitly straight-line distance estimate.
- Build, reorder, print and share a day-by-day trip draft. Itinerary notes, favourites and the checklist use browser local storage; a shared link contains the itinerary in its URL.
- Edit per-person budget assumptions, calculate totals, and load current indicative MNT exchange rates from the public ExchangeRate-API endpoint. If that service fails, conversions are reported as unavailable.
- Use a searchable local directory, seasonal guide, checklist, locally running assistant demo, language-label preview, FAQs and validated form previews.

## Data integrity and service boundaries

This repository is a **front-end prototype**, not a live travel agency or production booking system.

- Tour cards and offers are example itinerary concepts, not operator products, confirmed dates, discounts or prices. Budget defaults are editable illustrations, not researched quotations.
- No real traveler counts, customer reviews, venue reviews, opening hours, accommodation rates, weather forecasts, visa guarantees or business contact information are invented.
- The assistant is explicitly rule-based demo content, not an AI model. Detailed guide, destination, tour and form copy remains in English; only primary navigation and the journey finder have English, Mongolian, Korean and Chinese label translations.
- Contact, newsletter, tour-enquiry and login forms never transmit or save submitted data. No payments, account recovery, user profiles, cloud storage or protected admin dashboard are configured.
- The map uses Leaflet, OpenStreetMap tiles and named OpenStreetMap features in a limited central Ulaanbaatar search area. This depends on external services and their availability and terms.
- MNT conversion requests current indicative rates from `open.er-api.com`; its reported update time is displayed. No live rate is fabricated when the service is unavailable.

## Production integration checklist

1. Deploy a server-side application and configure Supabase (or equivalent) authentication, database, migrations, role-based authorization and row-level security. Never grant administrator access from client-side code.
2. Connect verified tour operators, supplier inventory, pricing, availability, cancellation terms and enquiry persistence. Keep payment processing disabled until a provider is securely integrated.
3. Add a weather provider and a server-side proxy; keep provider keys out of browser code. Add an AI provider through an authenticated server endpoint with rate limits, privacy controls and a visible fallback mode.
4. Configure a consent-aware email/contact provider and newsletter double opt-in. Write and review production privacy, cookie and terms policies.
5. Verify destinations, photography rights, fees, transport, current visa/entry information and emergency details with authoritative local sources. Obtain consent and provenance before publishing reviews or community photographs.
6. Translate and review every destination, form, guide and error state with professional translators before describing the product as fully multilingual.
7. Review third-party map, tile, imagery, currency and font provider terms; configure caching, security headers, content security policy, monitoring and accessibility testing.

## Project files

- `index.html` — page structure, guide content, forms and dialogs.
- `styles.css` — brand system, responsive layout, motion and print layout.
- `app.js` — destination/tour discovery, map, local trip tools, estimate calculator and demo integrations.
