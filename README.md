# VERDANT – The Secret Garden

A fully green, responsive plant shop made with HTML5, CSS3 and JavaScript.

## Run it in VS Code
1. Right-click the ZIP and choose **Extract All**.
2. Open VS Code, then **File > Open Folder** and pick the extracted `verdant` folder.
3. Open **Extensions** (Ctrl+Shift+X), search **Live Server** (by Ritwick Dey) and install it.
4. Right-click `index.html` and choose **Open with Live Server**.
5. The site opens in your browser (usually http://127.0.0.1:5500) and reloads when you save.

Without Live Server, double-click `index.html`.
**Keep the internet on**: photos and fonts load online.

## Files
| File | What it does |
|---|---|
| index.html | Page structure and text |
| style.css | Green colour theme, layout, animations, mobile design |
| script.js | Plant data, filters, bag, menu, form check |

## Features
- Sticky header, mobile menu, smooth scrolling, current-section highlight
- 8 plants with Indoor, Outdoor, Air Purifying and Easy Care filters
- Shopping bag with +/−, remove, automatic totals, saved after refresh
- Delivery ₹79, free from ₹999
- Newsletter email validation, scroll and hover animations

## How it works (for your review)
1. `plants` is an array of objects. `renderProducts()` turns it into cards.
2. Filtering uses `array.filter()` on each plant's `tags`.
3. The bag is an object `{ id: quantity }`; `renderCart()` recalculates totals with `reduce()`.
4. `localStorage` keeps the bag after a page refresh.
5. One click listener on a parent handles all buttons inside it (event delegation).
6. `IntersectionObserver` fades sections in as you scroll.

## Easy changes
- Prices, names, photos: edit `plants` in script.js
- Colours: edit `:root` in style.css
- To use your own photo: put it in an `images` folder and set `img: "images/monstera.jpg"`

## Demo notes
Checkout and newsletter are demonstrations; nothing is sent or charged.
Reviews, address, phone and email are placeholders. Social icons open each platform's home page.

## Photo credits
Unsplash (Unsplash License): Aaron Vasquez (hero), Sayan Majhi (snake plant),
Stephanie Harvey (fiddle leaf fig), Fath (monstera leaf).
WordPress Photo Directory, wordpress.org/photos (CC0): monstera, areca palm,
peace lily, money plant, aloe vera, ZZ plant.
