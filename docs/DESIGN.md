# GlutenScout Design System

> Source of truth: the GlutenScout design system (https://claude.ai/artifact/PWYaC62nFk9q7Ghd9rE5kM).
> This file is the in-repo copy for people and AI agents. If the two disagree, the design system wins — update this file to match.
> In code: tokens in `src/styles/tokens.css`, components in `src/components/`, shared app state (reports, votes, current user) in `src/data/store.jsx`.

GlutenScout helps gluten-sensitive and celiac diners find restaurants nearby, inspect dated safety evidence, and prepare questions before they visit. Every screen answers: **"Can I eat here safely, and how sure are we?"** — name, safety profile, last verified date, precaution badges, then ratings and reviews.

---

## Rules for AI agents (read first)

1. Use only the tokens below — never hard-code a hex value, font size or spacing that isn't listed. Reference tokens by name (e.g. `brand`, `space-4`).
2. Support light and dark themes on every screen.
3. Never write "Safe", "celiac-safe", "100% gluten-free" or "guaranteed" in UI copy. Show evidence, dates and sources instead; the diner decides.
4. Every safety claim shows a date. Every report shows its reviewer type.
5. Never signal safety with color alone — always icon + words + color.
6. Stars rate food and experience only, never gluten safety.
7. One green (`brand`) button per screen.
8. Text must meet 4.5:1 contrast (3:1 for 24px+ text, icons, borders).
9. Reuse the components below; don't invent new variants without updating the design system.

---

## Product flow

0. **Setup** — project scaffold, theme, navigation shell.
1. **Find a restaurant** — set location → nearby results (filter by distance) → restaurant detail.
2. **Inspect gluten-safety information** — restaurant answers + celiac/strict reviews + precaution badges → combined **safety profile** with last verified date.
3. **Call ahead when unsure** — call-ahead script: which meals are available, staff practices (glove changes, clean utensils), food prep (separate stations), decide whether to order.
4. **Keep reports trustworthy** — anyone can submit a dated report → reviewer type shown (celiac / strictness filter) → peer review checks claims and conflicts → moderation team validates flagged details.
   Report statuses: **Pending** (n of 2 matches) → **Confirmed** (2 Celiac/Strict GF verifiers match) or **Conflict** (anyone saw something different → moderation). Full rules: [contribute-verify.md](contribute-verify.md).

---

## Color tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `canvas` | #ffffff | #161616 | Page background (never pure black) |
| `surface` | #f5f5f5 | #1e1e1e | Search bar, pills, chips, sheets |
| `surface-raised` | #ffffff | #2a2a2a | Second elevation |
| `band` | #f0f0f0 | #0c0c0c | 8px section bands between page sections |
| `divider` | #e0e0e0 | #303030 | Hairlines, 1px borders |
| `pressed` | #ededed | #2a2a2a | Pressed background, secondary buttons |
| `ink` | #2b2b2b | #e6e6e6 | Primary text |
| `ink-secondary` | #6e6e6e | #a8a8a8 | Meta text, dates, inactive icons |
| `ink-tertiary` | #9a9a9a | #6e6e6e | Placeholders only (fails 4.5:1) |
| `on-brand` | #ffffff | #ffffff | Text/icons on `brand` |
| `brand` | #0f7b4a | #0f7b4a | Primary CTA fill, selected chip |
| `brand-pressed` | #0b5e38 | #0b5e38 | Pressed brand fill |
| `brand-deep` | #0a4d2f | #0a4d2f | Wordmark, avatar monogram, reviewer-type tag text (light) |
| `brand-ink` | #0f7b4a | #4cc38a | Green as text/icon: active tab, focus ring, chosen actions |
| `brand-tint` | #e3f4ea | #13301f | Quiet green background, reviewer-type tag |
| `brand-disabled` | #b9dec8 | #1e3a2a | Disabled primary button |
| `star` | #e06a00 | #e06a00 | Filled rating star (food rating only) |
| `star-empty` | #e3e3e0 | #3a3a3a | Empty star |
| `status-open` | = `brand-ink` | = `brand-ink` | "Open" |
| `status-closed` | #d62f2f | #f06a6a | "Closed" and errors — the only red |
| `status-warning` | #b45309 | #e08b2d | "Closes soon", warnings |
| `link` | #0073bb | #4fa3d9 | Text links |
| `evidence-confirmed` | = `brand-ink` | = `brand-ink` | Confirmed precaution (check icon) |
| `evidence-confirmed-bg` | = `brand-tint` | = `brand-tint` | Background for confirmed |
| `evidence-conflict` | = `status-warning` | = `status-warning` | Reports disagree (triangle icon) |
| `evidence-conflict-bg` | #fff6ec | #33240f | Background for conflict |
| `evidence-unverified` | = `ink-secondary` | = `ink-secondary` | Restaurant-only or out of date (clock icon) |
| `evidence-unverified-bg` | = `surface` | = `surface` | Background for unverified |
| `scrim` | rgba(0,0,0,0.4) | same | Behind sheets |
| `photo-button` | rgba(0,0,0,0.45) | same | Floating buttons on photos |

## Typography

Font: **Open Sans** (Google Fonts, weights 400/600/700/800). Fallback: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif`.

| Style | Size | Weight | Line height | Use |
|---|---|---|---|---|
| `screen-title` | 32 | 800 | 1.2 | Navigation titles |
| `business-name` | 24 | 800 | 1.2 | Restaurant name |
| `section-header` | 20 | 700 | 1.25 | "Safety profile", "Reports" |
| `card-header` | 16 | 800 | 1.3 | Sub-sections |
| `emphasis` | 15 | 700 | 1.3 | Ratings, key stats |
| `body` | 14 | 400 | 1.55 | Review text — never bold |
| `reviewer-name` | 14 | 700 | 1.3 | Report author |
| `meta` | 13 | 600 | 1.4 | Dates, locations, counts |
| `caption` | 12 | 600 | 1.4 | Peer-review actions |
| `button` | 15 | 700 | 1.0 | Primary buttons |
| `chip` | 13 | 600 | 1.0 | Chips, badges (fixed size) |
| `tab-label` | 10 | 600 | 1.0 | Tab bar (fixed size) |

## Spacing, radius, shadow

- Spacing (4px base): `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 20 · `space-6` 24 · `space-8` 32 · `space-10` 40 · `space-12` 48 · `space-16` 64. Content inset = `space-4`.
- Radius: `radius-sm` 4 (photos) · `radius-md` 8 (buttons, inputs, safety profile) · `radius-lg` 12 (sheets) · `radius-pill` 500 (chips, badges) · `radius-circle` 50% (avatars).
- Shadow: flat by default. `shadow-raised` `0 1px 4px rgba(0,0,0,0.10)` (sticky search bar) · `shadow-sheet` `0 -4px 20px rgba(0,0,0,0.16)` (bottom sheets).
- Touch targets ≥ 44px. Motion 120–300ms ease-out; nothing flashes on safety information.

---

## Components

**Button**
- Primary: `brand` fill, `on-brand` text, `button` style, `radius-md`, 13×26 padding, min height 44. Pressed `brand-pressed` + scale 0.98. Disabled `brand-disabled`, text 60% opacity.
- Secondary: transparent, 1px `divider`, `ink` 14/600, 11×20 padding.
- Ghost icon (Save / Share / Directions): 56×44, 1px `divider`, `ink-secondary`; selected → `brand-ink`.

**PrecautionBadge** — a pill naming one kitchen practice and its evidence state. Confirmed = check + `evidence-confirmed` on `evidence-confirmed-bg`; Conflict = triangle + `evidence-conflict` on `evidence-conflict-bg`; Unverified = clock + `evidence-unverified` on `evidence-unverified-bg`. `chip` type, `radius-pill`, 6×12 padding. Labels name practices ("Separate prep area", "Gloves changed", "Shared fryer?"), never verdicts.

**SafetyProfile** — the combined summary on a restaurant page. `section-header` "Safety profile" → "Last verified {date}" in `meta` `ink-secondary` with clock (always shown) → PrecautionBadges row → source lines ("Restaurant answers · updated {date}", "{n} celiac / strict reports · newest {date}", or "{n} diner reports" in version A of the [Who verified it test](ab-test-verified-by.md)) → conflict notice on `evidence-conflict-bg` in words when reports disagree → secondary "Call ahead" button when anything is conflicting or unverified. 1px `divider`, `radius-md`, `space-4` padding.

**ReviewCard (report)** — no border; separated by 1px `divider`, `space-4` vertical padding. 40px circle avatar (monogram on `brand-deep`). Name `reviewer-name` + required reviewer-type tag (Celiac / Strict GF / Gluten-sensitive / Restaurant) in `brand-deep` on `brand-tint`. Location + report count and visit date in `caption` `ink-secondary`. Stars (food). Body in `body`, "Read more" after 4 lines. Peer actions: Helpful · Matches my visit · Report conflict (`caption`, chosen → `brand-ink`).

**StarRating** — five stars, `star` / `star-empty`, 2px gap, half-star steps only. Sizes 22 / 18 / 15 / 14. Always paired with the count: "4.5 · 3,812 reviews".

**FilterChip** — `surface` fill, 1px `divider`, `radius-pill`, `chip` text, 9×16 padding, optional 15px glyph in `brand-ink`. Selected: `brand` fill, `on-brand` text. Horizontal scroll, 10px gap. Examples: Celiac reports · Dedicated fryer · Within 2 mi · Verified this month.

**ReportStatus** — peer-review state of a report, built on the PrecautionBadge styles. Pending = clock + "Pending · n of 2 matches" on `evidence-unverified-bg`; Confirmed = check + "Confirmed by 2 verifiers" on `evidence-confirmed-bg`; Conflict = triangle + "Conflict · sent to moderation" on `evidence-conflict-bg`.

**StepHeader** — top of each step in a multi-step flow: "Step n of N" in `meta` `ink-secondary` → 4px progress track (`divider` track, `brand-ink` fill, `radius-pill`) → `section-header` title → optional `body` `ink-secondary` helper.

**TextField / TextArea** — `meta` label above; input with `surface` fill, 1px `divider`, `radius-md`, 10×12 padding, min height 44 (text area 120). Placeholder `ink-tertiary`. Error: `status-closed` border plus triangle icon and words in `caption` below. Optional character counter in `caption` `ink-secondary`.

**Checkbox** — native checkbox (20px, `accent-color: brand`) with a `body` label; whole row is a 44px touch target.

**StarInput** — tap-to-rate food rating: five 44px buttons with 32px stars (`star` / `star-empty`), whole stars, tapping the current value clears it. Always labelled as a food rating.

**ActionBar** — sticky bottom area for the screen's main action: `canvas` background, top 1px `divider`, `space-3`×`space-4` padding, sits at the bottom even on short screens. Holds the one primary button plus any secondary buttons, and an optional `caption` note explaining why the primary is disabled.

**Notice** — neutral explanation box: `surface` fill, `radius-md`, 10×12 padding, info icon in `ink-secondary`, `body` text. For disagreement between reports use the SafetyProfile conflict note instead.

**MealCard** — photo, meal name, restaurant · distance, dated evidence line, up to 2 PrecautionBadges, then StarRating with a *See details ›* affordance in `link` on the right (the whole card opens). Optional `evidence` line (icon + words + tone, must include the date) replaces the plain "Last verified" line. `compact`: photo, meal, restaurant and a chevron only, for pick-a-meal lists. Optional `ingredients` line ("Ingredients: 2 to ask about" / "all confirmed" / "1 contains gluten") in `meta`: check in `evidence-confirmed`, question mark in `ink-secondary`, or × with `evidence-conflict` bold text.

**Ingredients & hidden gluten** — meal page section below the safety check. `section-header` → summary line (same icons as the card line) → "Main ingredients" `caption` label with a `body` list → "Where gluten can hide" rows. Each row: 24px status circle (safety-row style) → component name + kind (Sauce, Marinade…) → status in bold words (Gluten-free confirmed = check / `evidence-confirmed`; Contains gluten = × / `evidence-conflict`; Unknown – ask staff = ? / `ink-secondary`) · dated source ("Listed by restaurant, {date}" / "Reported by 2 celiac diners, {date}") → for unknowns, an "Ask: …" question and for gluten items how to order around it, on `surface` (`evidence-conflict-bg` for gluten), `radius-lg`. Problems sort first; single-diner confirmations get "needs more reports".

**ConfirmDialog** — yes/no check before removing or deleting. Modal styles (`surface-raised`, `radius-lg`, `shadow-sheet` on `scrim`), `section-header` title as a question, `body` explanation, primary "Yes, …" and secondary "No, keep it". Focus starts on the safe choice; Escape cancels.

**ScreenHeader** — back button + title. `backTo` for fixed steps in a flow; `fallbackTo` for screens reachable from many places (Back returns the way you came; the fallback is used only when there's no history).

**Screen transitions** — a new screen slides 12px and fades in over `motion-slow` (300ms ease-out); off under `prefers-reduced-motion`.

**Navigation** — tab bar: Home · Discover (also active on meal pages) · Saved · Contribute · Account. Saved is a photo grid of saved meals only; your own reports live in Contribute.

**Page layout** — restaurant page order: photo header → name, stars, hours → `band` → SafetyProfile → `band` → call-ahead → `band` → reports. Bands (8px `band`), not bordered cards, separate sections.

---

## Voice

- Evidence, not guarantees: "Separate prep area — confirmed by 4 celiac reviewers."
- Dates on everything: "Last verified Sep 12, 2026."
- Conflicts in words: "2 reports disagree about the fryer."
- Calm, short, plain. No alarm words, no medical advice. When evidence is thin, point to the call-ahead script.
