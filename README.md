# Red Raven - Angular project

Converted from the static site (Angular 22, standalone components).

## First: add your images and videos

They are left out of the zip to keep it small. Copy the `img` and `videos` folders from
the original site into `public/`, so you have `public/img` and `public/videos`.

## Run it

Needs Node.js 22.22.3+ or 24.15+.

    npm install
    npm start        # http://localhost:4200

## Publish it

    npm run build

Upload everything inside `dist/redraven-angular/browser/` to the web root.
The included `.htaccess` makes addresses like /ert work on Apache. On other servers,
send unknown addresses to `index.html`.

The contact form posts to `process.php`, so it needs a server with PHP. It will not
send from `npm start`.

## Where things are

    src/app/pages/<page>/      one component per page (.ts, .html, .css)
    src/app/shared/header/     menu bar of the inner pages
    src/app/shared/footer/     footer
    src/app/shared/behaviors/  sliders, popups, menus, counters, scroll effects
    src/app/app.routes.ts      page addresses
    public/css, public/img     the original styles, images, videos and fonts

The original design comes from the shared sheets in `public/css`. Edit those for
site-wide changes; use a page's own `.css` for changes to that page only.

## Not carried over

`old-index.html`, `header.html` and `email.html` (unused by the live pages).
