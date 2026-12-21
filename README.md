# zanecamacho.com

Zane Camacho's portfolio site. Plain HTML, CSS and JavaScript, hosted on GitHub Pages at https://zanecamacho.com. There is no build step: what is in this folder is what the site serves.

## Pages

| URL | File | What it is |
| --- | --- | --- |
| `/` | `index.html` | Home: title, reel player, about, coming soon, contact |
| `/media` | `media.html` | Reels, press quotes, pictures, contact |
| `/resume` | `resume.html` | Resume, with the "download zane's resume?" pop-up |
| (any bad address) | `404.html` | "No signal" page |

Links use extensionless addresses (`/media`, not `/media.html`). GitHub Pages serves them automatically. They only work on the live site, not when a file is opened straight from your computer.

## Files

- `style.css`: all styling. It is built up in layers, and the newest rules are at the bottom. The home page's calmer look is scoped to `body.calm`, which is set on `index.html` only.
- `script.js`: loads the YouTube players, builds the email address, and runs the small effects (title ripple, pop-up buttons).
- `images/`: every picture. The pictures on the media page are `still-N.jpg` (full size) and `still-N-thumb.jpg` (thumbnail).
- `Zane_Camacho_Resume.pdf`: the file the resume downloads serve. Replace it with a new PDF of the same name to update.

## Updating things

- **Add a picture:** put `still-N.jpg` and `still-N-thumb.jpg` (600 x 750) in `images/`, then add one `<a class="still">` line after the last one in `media.html`. Update the "N objects" count in that page's status bar.
- **Change or add a reel:** the YouTube ID is in `data-youtube-id` on a `reel-player` element in `index.html` and `media.html`. Put only the ID there, not the whole link.
- **Change the email address:** it is assembled in `script.js` so it isn't printed in the page source.
- **Press quotes:** edit the `<figure class="quote">` blocks in `media.html`.
- **Coming soon box:** edit the text and GIF in the `#upcoming` section of `index.html`.
- **Style changes:** add rules at the bottom of `style.css`. After a change, bump the number in `style.css?v=NNN` in all four pages so visitors' browsers load the new file.

## Publishing

1. In the GitHub repository, upload the changed files (or the whole folder). Keep the folder structure, including `images/`.
2. Do not delete `CNAME` or `.nojekyll` if they are in the repository. `CNAME` tells GitHub Pages the site's domain is `zanecamacho.com`.
3. Wait a minute or two, then refresh. If an old version still shows, hard-refresh (Cmd + Shift + R on a Mac).

## Domain

The domain is registered at Namecheap. In Namecheap's Advanced DNS there are four A records for `@` (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and a CNAME for `www` pointing to `zanecamacho.github.io`. In GitHub, Settings > Pages has the custom domain `zanecamacho.com` with Enforce HTTPS ticked.

## Left over

Not used by the pages, safe to delete: `avatar-*` images and the `icon-vol-*` and `icon-sound-*` images. There is no `og:image` yet, so link previews on social media show no picture.

## Security notes

This is a static site: no server code, logins, forms, database, API keys or environment variables, so none of that can leak from it.

- Each page has a Content Security Policy (a `<meta>` tag in the head). It only lets the page load its own files, Google Fonts, and YouTube/Vimeo players. If you add something from another site (a new font, a widget, a different video host), add that site to the policy in all four pages or it will be blocked.
- If you ever change the small inline script in the head of a page, its hash in the policy has to be updated too. Easiest is to leave that script alone.
- A referrer policy limits what other sites learn about where visitors came from.
- GitHub Pages doesn't let a site set its own response headers, so protections that need real headers (clickjacking protection, HSTS) can't be added here. Tick "Enforce HTTPS" in the Pages settings; GitHub handles HSTS on its side.
- The email address is assembled by `script.js` so it isn't sitting in the page source for scrapers.
- Never put passwords, tokens or keys in this repository. Anything in it is public.
