# Electro-Tech Store

ملخص بالعربي: واجهة متجر إلكترونيات من أربع صفحات، بسلة تعمل بالـlocalStorage وتسجيل دخول محلي، وكروت منتجات بتنقلب بالـ3D.

A four-page front end for an electronics store: a product grid, a login page, a register page and a full cart page. The eight products are typed into `js/script.js`, the cart lives in `localStorage`, and the "account" is a username and password kept in `localStorage` too.

## Stack

- HTML, one file per page: `index.html`, `login.html`, `register.html`, `cartproducts.html`
- CSS in `css/stley.css`: a responsive card grid with a 3D flip on hover (`perspective`, `transform-style: preserve-3d`, `backface-visibility`)
- Vanilla JavaScript, no framework and no build step: `js/script.js` draws the products and the cart badge, `js/porter.js` draws the cart page, `js/Login.js` and `js/Register.js` handle the two forms
- Font Awesome 6 copied locally as `css/all.css` plus `webfonts/`

## Run it locally

```bash
git clone https://github.com/essamfoudadev/project4.git
cd project4
python3 -m http.server 8000
```

Open http://localhost:8000. Use a server rather than opening the files directly: the cart and the login depend on `localStorage`, which browsers restrict on `file://` pages.

## What is deliberately out of scope

- No backend and no database. Nothing leaves the browser.
- No payments. "buy now" adds the item and opens the cart page.
- The login is not authentication. It compares what you type with what `localStorage` already holds, so it demonstrates the flow only.
- Eight products with no search, no filter and no pagination.

## Known issue

The Register link on `login.html` points at `Register.html` with a capital R, while the file is `register.html`. That works on Windows, where file names are case-insensitive, and returns a 404 on GitHub Pages, where they are not. Change the `href` to `register.html` before publishing this on Pages.

## Next

Move the product list out of `script.js` into a JSON file or a small API, and keep the cart behind the same API so it survives a different browser. After that, replace the `localStorage` login with a real session.
