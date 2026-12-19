# Monitor Lizard BD — গুইসাপ Field Guide for Bangladesh

An offline, bilingual (English / বাংলা) field guide to Bangladesh's three monitor lizards: the Bengal monitor (গুইসাপ, *Varanus bengalensis*), the yellow monitor (সোনা গুই / হলদে গুই, *V. flavescens*) and the Asian water monitor / ring lizard (রামগদি / কালো গুই, *V. salvator*).

## Problem

A guishap in a homestead garden is often feared as venomous or killed on sight — yet all three species are non-venomous, harmless unless cornered, and Schedule-I protected. Their conservation picture is also easy to misread: the yellow monitor is globally Endangered but only Near Threatened nationally, while the water monitor is Vulnerable in Bangladesh but Least Concern globally. This guide puts the three species, both status labels side by side, an honest ID helper and bite first aid into one offline page that works in a haor, a garden or the Sundarbans fringe with no signal.

## Features

- **Guide** — seven source-labelled fact cards (the three species; national vs global status; sizes 61–175 cm / 45–95 cm / up to ~3 m; habitats; non-venomous and harmless unless cornered; forked tongue and Jacobson's organ; 7–10-month eggs, Schedule-I protection, hunting and habitat threats) plus a bite safety note labelled as general first aid, not medical advice (wash with soap under running water 15 minutes, hospital the same day).
- **Species** — three searchable cards (English / বাংলা / scientific name) with status filters (national Near Threatened, national Vulnerable, global Endangered, favourites), size bars on a shared 300 cm scale, national (2015) and global IUCN statuses shown separately, and persisted favourites.
- **ID helper** — four-clue ranking (size, colour, habitat, relationship with water) with an honesty disclaimer, plus a length size-check with overlap-aware wording.
- **Places & threats** — eight searchable, filterable entries: homestead gardens/farmland, forests and bushes, haor/beel wetlands, Sundarbans mangroves, the coast, hunting for skin, hunting for meat, and habitat loss/fragmentation.
- **Sighting log** — validated localStorage log (real dates, no future dates, general place required, species picker, count 1–50), totals, JSON export, strict JSON import, typed-`DELETE` erase. Ships empty; never record exact locations of a protected animal.
- **Quiz** — eight bilingual questions drawn only from the verified facts above, with explanations and a persisted best score.
- **EN / বাংলা toggle** persisted across visits, with Bengali digits in বাংলা mode. Zero network requests; fully offline; 390px mobile layout with no horizontal overflow.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Classic scripts (no ES modules, so `file://` works). Pure logic in `js/core.js` is shared between the browser and the Node test suite; UI in `js/app.js`.

## Prerequisites

Any modern browser. Node.js 18+ only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/monitor-lizard-bd.git
cd monitor-lizard-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 63 unit tests over js/core.js
node tests/smoke.mjs      # 40 headless-Chromium checks (20 @1280px + 20 @390px)
```

## Deployment

Static site — GitHub Pages from `main` / root. No environment variables, no secrets, no backend.

## Limitations

- Facts were checked 2026-12-19 against Banglapedia "Lizard", the Mijanur & Iliazovic 2016 review, the National Red List of Bangladesh (2015), global IUCN assessments (yellow monitor Endangered, 2021), Daily Star (2017, Dr Kamrul Hasan) and Prothom Alo. National and global statuses genuinely differ and are labelled separately in the app.
- No population numbers are shown — none are reliable. No prices, phone numbers or exact locations.
- The ID helper ranks possibilities from clues; sizes overlap and it is not a certain identification.
- Bite guidance is general first aid only, not medical advice.
- The sighting log is private to one browser and is not a scientific record.

## Uniqueness

Factory stems checked before building: `monitor`, `guishap`, `varanus` — no prior factory product on this subject. The only earlier mentions are incidental: air-quality-bd's "not a live monitor" wording and a water-monitor card inside ratargul-bd. GitHub search `user:fahad3235 monitor` returned 0 repos and `user:fahad3235 guishap` returned 0.

## Status

Factory run #684 (2026-12-19, 15:00 slot). Built and tested locally (63/63 unit + 40/40 smoke, zero network requests, no 390px overflow). Never corner, feed or keep a wild monitor lizard — all three species are Schedule-I protected under the Wildlife (Conservation and Security) Act, 2012.
