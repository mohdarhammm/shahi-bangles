SHAHI BANGLES - WEBSITE
=======================

Open index.html in a browser to view the site. To put it online, upload the
whole folder (all files and the "assets" folder) to any web host
(Netlify, Vercel, GitHub Pages, or your hosting provider).

PAGES
  index.html        Home
  products.html     All bangles, with style and colour filters
  colours.html      Custom colours: 100+ shades and your own colour
  about.html        Who we are, size guide, wholesale
  bangle-*.html     One page for each design (48 pages)

FILES
  assets/css/style.css   All styling
  assets/js/data.js      Your WhatsApp number and the product list
  assets/js/app.js       Cart, WhatsApp orders, Hindi toggle, filters
  assets/img/            Hero photo and product photos

COMMON CHANGES
  - WhatsApp number: edit WA in assets/js/data.js (country code first, no +).
  - Prices, names, styles: edit assets/js/data.js AND the matching
    bangle-*.html and products.html pages (they show the same details).
  - New photos: replace files in assets/img/p/ with the same file name.

IMPORTANT
  - The cart is saved in the customer's browser and carries across pages.
  - Contact details and address are in the footer of each page.

BANGLES PER SET
  Each design can be bought as 24, 36, 48 or 72 bangles. The price of a
  pack is the 12-bangle price (stored in assets/js/data.js) x (bangles / 12).
  To change the pack sizes or add bulk discounts, edit price() in
  assets/js/app.js and the pack options in the HTML pages (or ask for a rebuild).

SHARPER ZOOM PHOTOS
  Put large photos (about 2000x2000) in assets/img/zoom/ with the same file name.
