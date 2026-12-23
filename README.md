# Aara's Desk

An interactive portfolio built around a photo of a real desk. Pick an object, zoom in, snoop around.

Plain static site: HTML, CSS, JavaScript and JSON. **No build step, no server code, no tracking, no third-party requests** (fonts are self-hosted).

---

## 1. Put it online (GitHub Pages, free)

1. Create a new repository on GitHub (for example `aaras-desk`). Public is fine.
2. Upload everything in this folder to the repository root. `index.html` must sit at the top level, next to `assets/` and `content/`. (Drag and drop in the GitHub web page works. Make sure the hidden file `.nojekyll` goes up too.)
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/aaras-desk/`.

Want your own domain? In **Settings → Pages → Custom domain**, add it and follow GitHub's DNS instructions. (Netlify works the same way: drag this folder onto netlify.com/drop.)

To update the site later, edit a file on GitHub (pencil icon), commit, and wait a minute.

## 2. Preview on your computer

The content is loaded from JSON files, so double-clicking `index.html` will not work. Run a tiny local server instead:

```
cd aaras-desk
python3 -m http.server 8000
```

Then open <http://localhost:8000>. (Any static server works, for example `npx serve`.)

---

## 3. What is in the folder

```
index.html              The page shell. Rarely needs editing (title, description).
content/                <- YOUR WORDS LIVE HERE
  site.json             Name, email, intro lines, footer, the "roles" statement, the closing "Still curious?" block
  projects.json         The four themes and the ten projects
  invisible-layer.json  The Invisible Layer subpage
  impact.json           Dashboard cards, tools and the "also" line
  timeline.json         Timeline stops, side quests, awards, the plane
  community.json        The community page
  pages.json            Page banners, About, whiteboard, notebook, plain-view headings
  popups.json           The cards that open over the desk (sticky note, mug, headphones...)
  objects.json          Where each clickable object sits on the photo, and its label
assets/
  img/desk.webp         The desk photo
  img/projects/         Your project pictures (screenshots, flowcharts, prototype photos)
  img/about/            Your own photo
  css/style.css         Look and feel (colours are CSS variables at the top)
  js/load.js, app.js    The code
  fonts/                Self-hosted fonts (Fraunces, Figtree, Caveat Brush)
```

## 4. Editing content

Every file in `content/` is plain JSON: text in quotes, lists in square brackets. Keep the commas and quotes as they are. If something breaks, paste the file into <https://jsonlint.com> to find the typo.

Some conventions:

- **Gaps.** Text in `[square brackets]` shows on the site as a dashed "to confirm" highlight. Replace it with the real text and delete the brackets. To list every gap left, search the `content` folder for `[`.
- **HTML is allowed** in text fields, for example `<b>bold</b>` or a link `<a href="https://...">text</a>`. Use `</p><p>` to split a field into paragraphs.
- Quotes inside text need a backslash (`\"`) or use curly quotes (“ ”).
- `{{email}}` in popup text is replaced with your email from `site.json`.

### Add or change a project (`projects.json`)
Copy an existing project block inside `"projects"`, change `slug` (a short unique word with no spaces, used in the web address), set `theme` to `research`, `product`, `gtm` or `systems`, and fill in the fields. `skills` is a list. `evidence` is a list of `{ "label": "...", "url": "https://..." }` (leave out `url` for a plain line). Order in the file is the order on the site.

### Change a number (`impact.json`)
Each card has `number`, `suffix` (like `+`), `label`, `context`, `soWhat` and a small visual (`viz`). Numbers count up on load. Add `"reported": true` to flag a figure that is not independently verified. Cards link to the project named in `project`.

### Timeline (`timeline.json`)
`kind` is `milestone` (a main stop), `sidequest`, `award`, `move` (the plane) or `next`. Give a milestone a `tag` and `madeMe` and it appears in the "What it made me" column that fills in as you scroll. `area` (`education` or `work`) drives the filters.

### Popups (`popups.json`)
Each popup is a title plus a list of blocks (`p`, `hw`, `quote`, `btn`, `receipt`, `postcard` and so on; the list is at the top of the file). The "Suggest me a song / sitcom" and "Settle a debate" buttons are `btn` blocks with a `mail` subject and body, so visitors' replies land in your inbox.

## 5. Adding and updating pictures

Pictures live in `assets/img/` and are pointed to from the content files. The pattern is always the same: **save the file, upload it, add one line of JSON.**

**Prepare the picture.** Save it as WebP or JPG, about 1600 px wide for screenshots and flowcharts (800 px wide for a portrait), and under about 200 KB. squoosh.app does this in the browser. Use lowercase names with dashes, like `website-v1.webp`.

**Upload it.** Put project pictures in `assets/img/projects/` and your photo in `assets/img/about/`. On GitHub: open the folder, then *Add file → Upload files*, then commit.

**Point to it.**

- **A project picture** (website screenshot, flowchart, prototype photo): in `content/projects.json`, find the project and fill its `images` list. Add one block per picture:
  ```
  "images": [
    { "src": "assets/img/projects/website-v1.webp",
      "alt": "The first version of the Neurostellar website",
      "caption": "Version one, before the rebrand." },
    { "src": "assets/img/projects/decision-flow.webp",
      "alt": "Flowchart showing how a decision moves from idea to action",
      "caption": "How decisions flowed. Click to enlarge." }
  ]
  ```
  The pictures appear under the project's intro as a gallery. Visitors can click one to enlarge it, which is handy for flowcharts with small text. Order in the list is the order on the page, and they also show in the plain view.
- **Your photo on About me:** in `content/pages.json`, under `about`, set `"photo": { "src": "assets/img/about/aara.webp", "alt": "Aara at her desk" }`. Leave `src` empty to show the "Photo coming soon" placeholder.
- **The graduation photo on the coo popup:** in `content/popups.json`, find the `"photo"` block inside `coo` and fill in `src` and `alt`. Its `caption` shows under the photo.

**Update a picture later.** Upload a new file with the same name to replace it (the old one is overwritten), then hard-refresh the page (Ctrl+Shift+R or Cmd+Shift+R) because browsers keep old images. Or give it a new name and change the `src`.

**Always write the `alt` text** (a short description for people using screen readers) and avoid straight double quotes inside `alt` and `caption`. Use curly quotes or none. Content rules still apply: do not show anything confidential, such as the private Feminaura framework or the live Neurostellar app.

If you leave `images` as an empty list, the project simply shows its illustration and no gallery.

## 6. Changing the desk photo

1. Replace `assets/img/desk.webp` (keep the name, or update `image` in `site.json`). Aim for 16:9, about 2000 px wide, under 200 KB. Free tools such as squoosh.app convert to WebP.
2. The click areas in `objects.json` are `box: [left, top, right, bottom]` on a **1344 × 756** grid, whatever the real photo size. A photo that is 2688 px wide? Divide its pixel positions by 2.
3. Add `?debug` to the address (for example `localhost:8000/?debug`) to draw green boxes over every click area while you adjust them.
4. The intro text sits in the empty wall on the left. If your new photo has no space there, adjust the position in `fit()` in `assets/js/app.js`.
5. The small idle animations (steam, the ticking watch, the disco-ball glint, the monitor cursor) are placed by pixel position near the top of `app.js` (search for `IDLE`).

## 7. Look and feel

Colours and spacing are CSS variables at the top of `assets/css/style.css` (`--bg`, `--ink`, `--violet` is the teal accent, `--peach`, `--cherry`). Fonts are set in the `@font-face` rules at the very top. Change `--violet` to retheme the accent everywhere.

## 8. Built in

- Shareable page links that survive refresh (`#laptop`, `#project-ai-vs-human`: project pages use each project's slug).
- Keyboard use on every object, visible focus, labels for screen readers.
- **Mouse object** opens the tidy panel: plain-list view of everything (`#tidy`), reduce motion, larger text. Reduce motion is also honoured from the system setting.
- Sticky back bar, previous/next between projects, mobile layouts for every page.

## 9. Not included (yet)

- The drag-to-position layout editor and photo slicing tool from the original brief. Use `?debug` and `objects.json` instead.
- A vertical, scrollable mobile version of the desk. On a phone held upright the photo is cropped to the middle of the desk.
- The Invisible Layer's interactive 28-node map (the page has the ring diagram and the link to the full piece).

## 10. Content rules to keep (from the brief)

Say "informed", "contributed to" or "recommended" for strategic outcomes. Neurostellar was a consumer wellness company, so no clinical claims. No revenue, lead-to-customer rate, traffic or follower numbers. No claim of final UI ownership of the Neurostellar app. Keep Feminaura framework details private. Label unverified figures "reported".

## 11. Still to fill in before you publish

Search `content/` for `[` and replace: your start date or availability, social handles, CV link and the "last updated" date, three picks each for listening, reading and watching, your sitcom and myth favourites, your reason for staying in Glasgow, your own photo, project pictures, the graduation photo, testimonial quotes (with permission), Aara's Archive topics, and the list of academic conferences.
