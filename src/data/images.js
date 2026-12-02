// Every photo and illustration in src/assets/images, looked up by filename (without extension).
// Vite finds the files at build time, so adding an image is just dropping it in the right
// folder with the right name (see docs/images-needed.md). Anything missing returns null and the
// screen shows the gray placeholder instead of a broken image.
//
// A restaurant without its own photo shows one of its meals instead, so no list or page shows
// an empty box.
//
// meals/ and restaurants/ also have small thumbs/ copies for cards and list rows, so a screen
// full of cards doesn't download every full-size photo.

import { mealsAt } from './sample.js'

const byName = (files) =>
  Object.fromEntries(
    Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
  )

const MEALS = byName(import.meta.glob('../assets/images/meals/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }))
const MEAL_THUMBS = byName(import.meta.glob('../assets/images/meals/thumbs/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }))
const RESTAURANTS = byName(import.meta.glob('../assets/images/restaurants/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }))
const RESTAURANT_THUMBS = byName(import.meta.glob('../assets/images/restaurants/thumbs/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }))
const UI = byName(import.meta.glob('../assets/images/ui/*.{jpg,jpeg,png,webp,svg}', { eager: true, import: 'default' }))
const BRAND = byName(import.meta.glob('../assets/images/brand/*.svg', { eager: true, import: 'default' }))

// size: 'thumb' for cards and rows, 'full' for page headers.
export function mealPhoto(id, size = 'full') {
  return (size === 'thumb' ? MEAL_THUMBS[id] : null) ?? MEALS[id] ?? null
}

export function restaurantPhoto(id, size = 'full') {
  const own = (size === 'thumb' ? RESTAURANT_THUMBS[id] : null) ?? RESTAURANTS[id]
  if (own) return own
  for (const meal of mealsAt(id)) {
    const photo = mealPhoto(meal.id, size)
    if (photo) return photo
  }
  return null
}

export function uiImage(name) {
  return UI[name] ?? null
}

export const brandMark = BRAND.mark ?? null
