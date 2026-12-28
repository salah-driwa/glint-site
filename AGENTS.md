# Working on the Glint website

The page is plain HTML, CSS and JavaScript around the Glint gallery compiled to WebAssembly. The
components live in `salah-driwa/glint-ui`, checked out beside this folder; its `AGENTS.md` covers
them. A component bug is fixed there, then rebuilt here.

## Where things are

| Path | What |
|---|---|
| `index.html`, `site.js`, `style.css` | The page around the previews |
| `thumbs.js` | Thumbnails, picked by component name and page |
| `app/index.html` | Loads the wasm app, with the progress bar |
| `build.ps1` | Builds everything into `dist/` |
| `scripts/snippets.py` | Attaches each demo's source code to `demos.json` |
| `scripts/serve.py` | Local preview on port 8788 |
| `dist/` | What is published. Generated: never edit by hand |
| `netlify.toml` | Left from the earlier host; GitHub Pages is used now |

## Change and publish

1. `./build.ps1` (needs the tools in `README.md`; several minutes).
2. `python scripts/serve.py`, open `http://127.0.0.1:8788/dist/index.html#Name` for each thing changed.
3. Commit, including `dist/`, and push `main`. `.github/workflows/pages.yml` publishes to
   <https://salah-driwa.github.io/glint-site/>.

## Checking in a browser

- Read the console. After one Rust panic the app is dead until a reload, so a blank preview is often
  caused by the demo opened before it.
- Browsers cache the app for up to 10 minutes; reload it with
  `fetch('app/gallery_bg.wasm', {cache: 'reload'})`, and the same for `app/gallery.js`.
- A preview that is not visible on screen is throttled, so do not judge smoothness from it.
