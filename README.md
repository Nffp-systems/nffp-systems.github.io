# NFFP SYSTEMS // public portal

Website of NFFP SYSTEMS, an independent, artist-led cultural project in Rabat-Salé, Morocco: https://nffp-systems.xyz

## Site
Static, dependency-free. `index.html` is the portal; assets live in `assets/`. No build step.
Deployed by GitHub Pages with the custom domain in `CNAME`.
The woven QR tags open `qr.html`, which sends them to the broadcast page or to a scheduled page.

### Brand rules baked into the portal
- Void black `#08080A`, signal white `#F2F2F2`, chrome `#C8CCD0`, tactical gray `#6E7278`.
- Pastel cyan blue `#A6E4FA` is used only in the page backdrop (`assets/backdrop.css`). When that file changes, change the `?v=` value in every page that links it.
- `--signal` (red) is used only for the live status dot.
- One language at a time: English, French, Moroccan Darija. Every new English string needs an entry in `assets/i18n.js`.
- No emojis, prices, fabric specs or public event announcements. Email addresses appear only as labelled buttons.
- Never commit passwords, API keys, wallet keys or form secrets.
