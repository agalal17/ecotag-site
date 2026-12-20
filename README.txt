ECO TAG WEBSITE (Netlify)
=========================
site/                     the website (the pages people see)
  index.html              Home page (what is Eco Tag, what we check, brands, make your own tag)
  detectives.html         Label Detectives articles
  articles/               one page per starter article (for Google and AI search)
  games.html              Planet Games (Wardrobe Rescue, Speed Sort)
  team.html               Who we are
  admin/index.html        Admin page for writing articles (needs the password)
  assets/                 colours (style.css), menu and articles (common.js), brands and label (home.js), pictures
  robots.txt, sitemap.xml, llms.txt   help search engines and AI assistants find the site
netlify/functions/        the small program that saves articles safely
netlify.toml              settings for Netlify
package.json              tells Netlify which helper to install

Netlify settings: publish directory "site", functions directory "netlify/functions",
environment variable ADMIN_PASSWORD.
.
