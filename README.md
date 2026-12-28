# glint-site

The showcase for [glint-ui](https://github.com/salah-driwa/glint-ui): every component running in the
browser, with the code that draws it. The components are the Rust GPUI ones compiled to WebAssembly;
the page around them is plain HTML, CSS and JavaScript.

Live at <https://salah-driwa.github.io/glint-site/>.

Changing the site? Start with [AGENTS.md](AGENTS.md).

## Build

Needs a `glint-ui` checkout beside this folder, Python, and:

```
rustup target add wasm32-unknown-unknown
cargo install wasm-bindgen-cli --version 0.2.130 --locked
```

Then:

```
./build.ps1
python scripts/serve.py
```

The `wasm-bindgen-cli` version must match `wasm-bindgen` in glint-ui's `Cargo.lock`.

## Publish

GitHub Pages publishes the `dist` folder on every push to `main` (`.github/workflows/pages.yml`). After a change, run `./build.ps1`, commit `dist` and
push. Each rebuilt app adds about 9 MB to the git history.

## Limits

- The app is about 35 MB (9 MB compressed), downloaded once and cached.
- The icon picker's grid is empty in a browser: icons are fetched one by one and cannot be listed.
