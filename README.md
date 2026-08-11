# Blackwood & Blade — Men's Grooming Salon

A dark, luxury-themed single-page site for a men's grooming salon. Built with **HTML + Tailwind CDN**, no build step.

## � Structure

```
mens-grooming-salon/
├── index.html        # All sections (single-page)
├── css/
│   └── styles.css    # Custom polish (scroll reveal, hover states, scrollbar)
├── js/
│   └── main.js       # Nav, mobile menu, scroll reveal, booking form
└── README.md
```

## ▶️ How to run

There is no build step. Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
# Option 1: just double-click index.html

# Option 2: quick local server
cd C:/Users/bavan/mens-grooming-salon
python -m http.server 8080
# then visit http://localhost:8080
```

## 🎨 Design

- **Palette:** near-black `#0d0d0d`, surface `#1a1a1a`, warm gold `#c9a961`, bone text `#f5f5f5`
- **Type:** Playfair Display (serif headlines) + Inter (body)
- **Tailwind tokens:** defined inline in `<script>tailwind.config = {...}</script>` so colors like `bg-ink`, `text-gold` work.

## 🧱 Sections

1. **Hero** — full-bleed background image with slow Ken Burns zoom + gradient overlay
2. **Services** — three grooming packages (Essentials / Signature / Full Service)
3. **Styles** — signature cuts grid (4 styles with caption overlays)
4. **Barbers** — three barber profiles with circular photos
5. **Pricing** — full menu (Hair · Beard · Packages · Add-ons) with dotted leader lines
6. **Gallery** — masonry-style image grid
7. **Booking** — walk-in checkbox + full appointment form (UI-only submission)
8. **Footer** — address, hours, social

## ✏️ Customization

| What | Where |
| --- | --- |
| Brand name "Blackwood & Blade" | `index.html` — search for the brand string (hero, navbar, footer) |
| Colors / fonts | Top of `index.html` inside `tailwind.config` |
| Pricing numbers | `index.html` — search for `<dt>` in the `#pricing` section |
| Barber names / bios | `index.html` — `#barbers` section |
| Hero / gallery photos | Replace Unsplash URLs inside `index.html` (search for `images.unsplash.com`) |
| Address / hours / phone | `index.html` — `<footer>` |

## 📝 Booking form

The form is **UI-only** by default — it validates required fields and shows a green success banner. It does not actually send an email.

To make it real, pick one of:

- **Formspree / Web3Forms** — replace the form's `submit` handler with a `fetch(...)` to their endpoint.
- **EmailJS** — drop in their SDK and call `emailjs.send(...)` on submit.
- **Google Calendar / Calendly** — replace the form with an embedded widget.

The relevant code lives at the bottom of `js/main.js`.

## ♿ Notes

- Respects `prefers-reduced-motion` (disables scroll reveal + hero zoom).
- Mobile-responsive — collapses to a single column and a hamburger menu under 768px.
- All images are lazy-loaded.

---

Replace the placeholder brand, copy, and photos to make it yours.
