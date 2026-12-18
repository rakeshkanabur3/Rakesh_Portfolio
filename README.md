# Rakesh Kanabur — 3D Portfolio

A single-page portfolio with a hand-built 3D scene: a glowing particle wave, a
parallax starfield, an orbiting point-cloud sphere, and 3D-tilting project cards.

**No frameworks, no build step, no CDN.** Everything runs from these files, so it
works offline and deploys anywhere as static hosting.

```
index.html    structure
styles.css    styling
data.js       <-- YOUR CONTENT. This is the only file you need to edit.
main.js       rendering + the 3D engine
favicon.svg   tab icon
```

---

## 1. Add your content

Open `data.js` in any text editor and replace the values. Every line marked
`TODO` is a placeholder. You can add or delete items in `stats`, `skills`,
`timeline`, and `projects` — the layout adapts to any count.

To add your resume as a download: drop the PDF next to `index.html` and set
`resume: "resume.pdf"` in `data.js`.

To change the accent colour of a project card, set `accent` to `blue`,
`violet`, `cyan`, or `amber`.

## 2. Preview locally

Double-click `index.html`, or for a proper local server:

```bash
cd portfolio
python3 -m http.server 8000
# then open http://localhost:8000
```

## 3a. Deploy on GitHub Pages

1. Create a new public repo on GitHub (e.g. `portfolio`).
2. Upload all the files in this folder to the **root** of the repo.
3. Repo → **Settings → Pages** → Source: `Deploy from a branch` → Branch:
   `main` / `root` → **Save**.
4. Your site goes live in about a minute at
   `https://<your-username>.github.io/portfolio/`.

Tip: name the repo `<your-username>.github.io` and the URL becomes just
`https://<your-username>.github.io`.

## 3b. Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import the repo. Framework preset: **Other**. Leave build command empty and
   output directory as the root.
3. **Deploy.** Every push to `main` redeploys automatically.

No-repo alternative: at [vercel.com/new](https://vercel.com/new) you can drag
and drop this folder directly. Netlify Drop
([app.netlify.com/drop](https://app.netlify.com/drop)) works the same way.

---

## Notes

- **Performance:** the scene lowers its particle count and turns off pointer
  effects on small screens.
- **Accessibility:** honours `prefers-reduced-motion` (the scene renders one
  static frame and animations stop), keeps AA contrast, and supports keyboard
  focus.
- **SEO:** update the `<title>` and `<meta name="description">` in `index.html`
  once your real content is in.
- **Custom domain:** both GitHub Pages and Vercel let you attach one for free
  from their settings pages.

## Tuning the 3D scene

The knobs live near the top of section 5 in `main.js`:

| Constant | Effect |
| --- | --- |
| `STEP` | grid density — lower is denser and heavier |
| `SPAN` | how wide the wave spreads |
| `DEPTH` | how far it recedes toward the horizon |
| `CAM_Y` | camera height above the wave |
| `STAR_N` | number of stars |
| `FOV` | perspective strength |

Wave shape is the `h` expression inside the loop; the three `Math.sin` terms are
amplitude and frequency. Colours are the hex values in the same block.

---

## License

Code is released under the [MIT License](LICENSE). The personal content in
`data.js` (name, experience, projects, contact details) is mine — if you fork
this, please replace it with your own.
