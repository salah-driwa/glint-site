# glint-site

The showcase for [glint-ui](https://github.com/salah-driwa/glint-ui): every component running in the
browser, with the code that draws it. The components are the Rust GPUI ones compiled to WebAssembly;
the page around them is plain HTML, CSS and JavaScript.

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

The built files are not in git, so a Netlify deploy from the repository has nothing to publish. After
`./build.ps1`, drag the `dist` folder onto the site's Deploys page in Netlify.

## Limits

- The app is about 35 MB (9 MB compressed), downloaded once and cached.
- The icon picker's grid is empty in a browser: icons are fetched one by one and cannot be listed.
