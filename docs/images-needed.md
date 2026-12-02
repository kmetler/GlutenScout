# Images needed for the high-fidelity version

> **Status (Dec 2, 2026):** everything below is in `src/assets/images/` and wired in. Meals and
> restaurants without a photo were taken out of the example data (buckwheat pancakes, cinnamon
> roll, brisket, tuna roll, Red Mesa Smokehouse, Tide & Rice Sushi). Slice Society, Saffron Table
> and Canyon Diner have no photo of their own, so they show one of their meals instead.
>
> **To add a photo:** save it at 1600 px wide in `src/assets/images/meals/` or `src/assets/images/restaurants/`,
> using the filename above, then make the small card copy with
> `sips -Z 480 -s formatOptions 72 <file> --out src/assets/images/meals/thumbs/` (use `-Z 320` and
> `restaurants/thumbs/` for restaurants). It appears on the next reload with no code changes.
> Branding files (favicon, phone icon, link-preview image) live in `public/`.

Images live in `src/assets/images/<folder>/` under the **exact filename** shown. The app looks them up by name (`src/data/images.js`).

**General rules**
- **Format:** JPG for photos and SVG or PNG for illustrations. Keep each photo under ~250 KB (squoosh.app or tinypng.com can compress them).
- **Size:** at least the size listed. Bigger is fine, since it gets scaled down.
- **Framing:** the main subject goes in the middle with space around it. Meal photos are cropped to a square for cards and to a wide strip for page headers, so the center has to work for both.
- **Consistency:** pick one angle for all the food (all overhead or all 45°) and similar warm, natural lighting, so the cards look like a set.
- **Licensing:** use free-license sources (Unsplash, Pexels) and note who took each photo in the Credit column, so we can credit them.
- **Accuracy:** a dish should look like what the menu says. For example, the burger needs a bun, and the Caesar salad shouldn't have croutons.

---

## 1. Meal photos (19) — required

Folder: `public/images/meals/` · **1600 × 1200 (4:3), landscape**
Used on: meal cards (64px square), pick-a-meal lists (48px square), meal page header (full width), search results, saved meals.

| ✓ | Filename | Dish | Restaurant (cuisine) | Credit |
|---|---|---|---|---|
| ☐ | `gf-burger.jpg` | Cheeseburger on a gluten-free bun | Juniper Grill (American) | |
| ☐ | `salmon-plate.jpg` | Grilled salmon with roasted potatoes | Juniper Grill (American) | |
| ☐ | `corn-tacos.jpg` | Corn tortilla street tacos | Casa Verde (Mexican) | |
| ☐ | `carnitas-bowl.jpg` | Carnitas burrito bowl | Casa Verde (Mexican) | |
| ☐ | `rice-bowl.jpg` | Teriyaki rice bowl | Koji Kitchen (Japanese) | |
| ☐ | `miso-salmon.jpg` | Miso-glazed salmon with rice | Koji Kitchen (Japanese) | |
| ☐ | `pad-thai.jpg` | Pad thai with rice noodles | Lotus Thai Kitchen (Thai) | |
| ☐ | `green-curry.jpg` | Green curry with jasmine rice | Lotus Thai Kitchen (Thai) | |
| ☐ | `gf-pizza.jpg` | Margherita pizza, gluten-free crust | Slice Society (Pizza) | |
| ☐ | `chicken-caesar.jpg` | Chicken Caesar salad, **no croutons** | Slice Society (Pizza) | |
| ☐ | `breakfast-hash.jpg` | Sweet potato breakfast hash | Sunrise Café (Breakfast) | |
| ☐ | `turkey-sandwich.jpg` | Turkey avocado sandwich | Honey & Oat Bakery (Bakery) | |
| ☐ | `shawarma-plate.jpg` | Chicken shawarma plate with rice | Olive & Thyme (Mediterranean) | |
| ☐ | `falafel-bowl.jpg` | Falafel bowl with tahini | Olive & Thyme (Mediterranean) | |
| ☐ | `harvest-bowl.jpg` | Roasted chicken harvest bowl | Harvest Bowl (Salads & bowls) | |
| ☐ | `butter-chicken.jpg` | Butter chicken with basmati rice | Saffron Table (Indian) | |
| ☐ | `chana-masala.jpg` | Chana masala with basmati rice | Saffron Table (Indian) | |
| ☐ | `beef-pho.jpg` | Beef pho with rice noodles | Pho Lan (Vietnamese) | |
| ☐ | `country-omelet.jpg` | Country omelet with hash browns | Canyon Diner (Diner) | |

## 2. Restaurant photos (12) — recommended

Folder: `public/images/restaurants/` · **1600 × 900 (16:9), landscape**
Used on: the restaurant page header and as a small thumbnail in the Restaurants list. Show a storefront or dining room with **no visible real business names or logos**, because these are made-up restaurants.

| ✓ | Filename | Restaurant | Look for |
|---|---|---|---|
| ☐ | `sunrise-cafe.jpg` | Sunrise Café | Bright breakfast café |
| ☐ | `juniper-grill.jpg` | Juniper Grill | Casual American grill |
| ☐ | `casa-verde.jpg` | Casa Verde | Colorful Mexican restaurant |
| ☐ | `koji-kitchen.jpg` | Koji Kitchen | Minimal Japanese interior |
| ☐ | `lotus-thai.jpg` | Lotus Thai Kitchen | Warm Thai dining room |
| ☐ | `slice-society.jpg` | Slice Society | Pizzeria, pizza oven |
| ☐ | `honey-oat.jpg` | Honey & Oat Bakery | Bakery counter or pastry case |
| ☐ | `olive-thyme.jpg` | Olive & Thyme | Mediterranean café |
| ☐ | `harvest-bowl.jpg` | Harvest Bowl | Fresh salad/bowl counter |
| ☐ | `saffron-table.jpg` | Saffron Table | Indian restaurant interior |
| ☐ | `pho-lan.jpg` | Pho Lan | Vietnamese noodle shop |
| ☐ | `canyon-diner.jpg` | Canyon Diner | Classic diner booths/counter |

## 3. Home page redesign — required

Folder: `public/images/ui/`

| ✓ | Filename | Size | What it's for | Look for |
|---|---|---|---|---|
| ☐ | `home-hero.jpg` | 1600 × 1200 (4:3) | Big photo at the top of Home, behind or above "Confidence in every meal" | A friendly table of several colorful dishes, shot from overhead. Leave some calm space at the top or bottom for text. |
| ☐ | `home-hero-dark.jpg` *(optional)* | 1600 × 1200 | Same, for dark theme | A darker, moodier version of the same scene. Skip it and I'll darken the light one. |

## 4. Quick tour & setup screens — recommended

Folder: `public/images/ui/` · **1200 × 800 (3:2)**. These can be flat illustrations (SVG/PNG) or photos, but keep the 3 tour images in one style.

| ✓ | Filename | Screen | Look for |
|---|---|---|---|
| ☐ | `tour-1-meals.jpg` | Tour 1 · "Rate meals, not restaurants" | One plated dish in focus, or a menu with one item highlighted |
| ☐ | `tour-2-evidence.jpg` | Tour 2 · "How to read the evidence" | Cook in gloves at a clean prep station, or a separate fryer |
| ☐ | `tour-3-location.jpg` | Tour 3 · "Where are you eating?" | Map, or a street of restaurants |
| ☐ | `setup-welcome.jpg` | Account setup start / "You're all set" | People sharing a meal |

## 5. Contribute & empty states — nice to have

Folder: `public/images/ui/` · **800 × 600 (4:3)**. Simple illustrations work best here.

| ✓ | Filename | Where it shows | Look for |
|---|---|---|---|
| ☐ | `contribute-hero.jpg` | Top of the Contribute tab | Someone at a restaurant writing on their phone |
| ☐ | `call-ahead.jpg` | Call-ahead script screen | Person on the phone with a menu |
| ☐ | `empty-saved.svg` | Saved meals, when nothing is saved | Bookmark or empty plate |
| ☐ | `empty-reports.svg` | My reports, before any are written | Notepad or clipboard |
| ☐ | `report-submitted.svg` | "Report sent" confirmation | Check mark or thumbs-up |

## 6. Branding — nice to have

Folder: `public/`

| ✓ | Filename | Size | What it's for |
|---|---|---|---|
| ☐ | `logo.svg` | vector | Replaces the text "GlutenScout" wordmark on Home |
| ☐ | `favicon.svg` | vector, square | Browser-tab icon |
| ☐ | `apple-touch-icon.png` | 180 × 180 | Icon when saved to a phone home screen |
| ☐ | `og-image.jpg` | 1200 × 630 | Preview image when the link is shared |

---

### Leave these as they are
- **Reviewer avatars:** keep the colored initials. Stock photos of real faces on made-up reviewers could read as real people vouching for food safety.
- **Icons** (check, fryer, clock and the rest): those stay as the app's icon set.

### Counts
| Group | Count | Priority |
|---|---|---|
| Meals | 19 | Required |
| Home hero | 1 (+1 optional) | Required |
| Restaurants | 12 | Recommended |
| Tour & setup | 4 | Recommended |
| Contribute & empty states | 5 | Nice to have |
| Branding | 4 | Nice to have |
| **Total** | **45–46** | |
