## Minimal Portfolio (HTML/CSS/JS)

### Files
- `index.html` — content/sections
- `styles.css` — design + responsive layout
- `script.js` — small interactions (mobile menu, filter chips, copy email, lightbox, auto year)

### How to edit
- **Name/role/email/links**: open `index.html` and replace:
  - `Your Name`, `you@email.com`, and the `href="#"` links
- **Experience**: edit the list under `#experience`
- **Projects**: edit cards under `#projects`
- **Tools**: edit mini cards under `#skills` (and update `data-tags`)
- **Gallery**: replace each `.shot` button content with an `<img>`:

```html
<button class="shot" type="button" data-shot aria-label="Open image 1">
  <img src="./assets/sample1.jpg" alt="Dashboard sample" />
</button>
```

### Run locally
Any static server works. Examples:

**Option A (Python)**
```bash
python -m http.server 5173
```

**Option B (Node)**
```bash
npx serve .
```

Then open `http://localhost:5173`.

