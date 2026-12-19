# School Sobaks Int'l College — website

A static website (plain HTML, CSS and a little JavaScript). No build step, no backend.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | Vision, mission, core values, action plan, Director Academics |
| `academics.html` | JSS / SSS programmes, teaching approach, exams |
| `school-life.html` | Facilities, sports and houses, clubs, photo gallery |
| `admissions.html` | How to apply, fee plan, documents, FAQ, enquiry form |
| `contact.html` | Address, phone, map, enquiry form |

Enquiry forms open WhatsApp (0803 376 0870) with the parent's message pre-filled.
The number is set once in `assets/js/main.js` (`WHATSAPP`) and in the `wa.me` / `tel:` links.

## Adding photos

Until the school's own photos are ready, each slot shows a free stock photo from Unsplash
(Unsplash License: free to use, no attribution required), loaded from Unsplash's servers. The
stock link sits in each image's `data-fallback` attribute.

Save the school's own photos (JPG, landscape, about 1600px wide, under 400 KB) into
`assets/img/photos/` with these exact names. A local photo always wins over the stock one, with
no code change needed. The gallery captions on `school-life.html` describe the stock photos, so
update them as you add real ones.

| File name | Where it shows |
| --- | --- |
| `hero.jpg` | Home page, top (portrait shape works best) |
| `school.jpg` | Home and About — the school building |
| `hall.jpg` | Multipurpose hall |
| `sports.jpg` | Football field / inter-house sports |
| `garden.jpg` | School garden and banana orchard |
| `classroom.jpg` | A class in session |
| `clinic.jpg` | Health clinic |
| `tuckshop.jpg` | Tuck shop |
| `frontdesk.jpg` | Front desk office |
| `students.jpg` | Admissions page — a group of students |
| `director.jpg` | Director Academics portrait (portrait shape) — no stock photo here on purpose |
| `gallery-1.jpg` … `gallery-8.jpg` | Photo gallery (assembly, class, coding, quiz, garden, sports, debate, school building) |

Get parents' consent before publishing photos of children.

## Replace before going live

- Stock photos remain only for the clinic, garden and tuck shop (`clinic.jpg`, `garden.jpg`, `tuckshop.jpg`) — add real ones.
- Videos live in `assets/video/` (`sports-day.mp4`, `science-lab.mp4`, with `-poster.jpg` stills).
- `assets/img/crest.png` (and `crest-mark.svg`, `favicon.png`, `apple-touch-icon.png`)
  — the redrawn crest (raster). Swap in the designer's vector files when ready. Master copies are in
  `../docs/logo/`.
- `info@schoolsobaks.com` — placeholder email (footer and contact page).
- Office hours on `contact.html` — placeholder (Mon–Fri, 8am–4pm).
- Social links in the footer point to `#` until the handles are created.
- Map on `contact.html` — currently centred on Mowe-Ofada Road; replace the `src` with the
  school's exact Google Maps embed once the Google Business Profile is set up.
- Subject lists on `academics.html` are a general guide; check them against what is taught.

## Preview locally

```bash
cd schoolsobaks && python3 -m http.server 5181 --directory website
```

Then open http://localhost:5181.

## Hosting

Live at https://www.schoolsobaks.com (Vercel project connected to the GitHub repo `demola07/schoolsobaks-website`). Every push to `main` redeploys.


Any static host works: Netlify, Cloudflare Pages, GitHub Pages, or the cPanel hosting most
Nigerian registrars bundle with a domain. Upload the whole folder as-is.
