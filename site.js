// Sidebar, search palette and one component at a time, chosen by the address after #.
const byId = (id) => document.getElementById(id);
const preview = byId("preview");
const palette = byId("palette");
const ICONS = {
  "Actions": "mouse-pointer-click", "Controls": "toggle-right", "Inputs": "text-cursor-input",
  "Pickers": "list-filter", "Date and time": "calendar", "Layout": "layout-dashboard",
  "Navigation": "compass", "Overlays": "layers", "Data display": "table", "Charts": "chart-line",
  "Feedback": "bell", "Text effects": "type", "Motion and cards": "sparkles",
  "Backgrounds": "image", "AI and chat": "bot",
};

let demos = [];
let theme = localStorage.getItem("theme") || "dark";
let tab = "preview";
let loaded = "";
let found = [];
let marked = 0;
const open = new Set();

// No name after # means the homepage.
const current = () => demos.find((d) => d.name === decodeURIComponent(location.hash.slice(1)));
const link = (demo) => `#${encodeURIComponent(demo.name)}`;

function element(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// Icons are the Lucide files the app ships with, painted in the text colour.
function setIcon(node, name) {
  node.classList.add("icon");
  node.style.setProperty("--icon", `url("${new URL(`app/assets/icons/${name}.svg`, location.href)}")`);
}
const icon = (name) => {
  const node = element("span");
  setIcon(node, name);
  return node;
};

function pages() {
  const groups = new Map();
  for (const demo of demos) {
    if (!groups.has(demo.page)) groups.set(demo.page, []);
    groups.get(demo.page).push(demo);
  }
  return groups;
}

function sidebar() {
  const nav = byId("nav");
  const selected = current();
  if (selected) open.add(selected.page);
  const home = element("a", { href: "#", className: "top-link" }, icon("house"), "Introduction");
  if (!selected) home.setAttribute("aria-current", "page");
  nav.replaceChildren(home);

  let section = "";
  for (const [page, items] of pages()) {
    if (items[0].group !== section) {
      section = items[0].group;
      nav.append(element("h3", { textContent: section }));
    }
    const head = element("button", { type: "button", className: "category" },
      icon(ICONS[page]), element("span", { textContent: page }),
      element("small", { textContent: items.length }), icon("chevron-right"));
    head.setAttribute("aria-expanded", open.has(page));
    head.addEventListener("click", () => {
      open.has(page) ? open.delete(page) : open.add(page);
      sidebar();
    });
    nav.append(head);
    if (!open.has(page)) continue;
    const list = element("div", { className: "items" });
    for (const demo of items) {
      const item = element("a", { href: link(demo), textContent: demo.name });
      if (demo === selected) item.setAttribute("aria-current", "page");
      list.append(item);
    }
    nav.append(list);
  }
}

function home() {
  byId("count").textContent = demos.length ? `${demos.length} components` : "Components";
  if (demos.length) byId("browse").href = link(demos[0]);
  byId("categories").replaceChildren(...[...pages()].map(([page, items]) =>
    element("a", { href: link(items[0]), className: "card" },
      icon(ICONS[page]),
      element("strong", { textContent: page }),
      element("small", { textContent: `${items.length} components` }))));
}

// A small Rust highlighter: comments, strings, keywords, types and numbers.
const TOKENS = /(\/\/[^\n]*)|("(?:\\.|[^"\\])*")|\b(fn|let|mut|pub|use|struct|enum|impl|for|in|if|else|match|move|return|self|Self|true|false|const)\b|\b([A-Z][A-Za-z0-9_]*)\b|\b(\d[\d_.]*)\b/g;
const KINDS = ["comment", "string", "keyword", "type", "number"];
function highlight(code) {
  const out = [];
  let end = 0;
  for (const match of code.matchAll(TOKENS)) {
    const kind = KINDS[match.slice(1).findIndex((group) => group !== undefined)];
    out.push(code.slice(end, match.index), element("span", { className: kind, textContent: match[0] }));
    end = match.index + match[0].length;
  }
  out.push(code.slice(end));
  byId("code").replaceChildren(...out);
}

function load(again = false) {
  const demo = current();
  // A blank frame elsewhere, so no preview keeps running unseen.
  const address = demo ? `app/index.html?demo=${encodeURIComponent(demo.name)}&theme=${theme}` : "about:blank";
  if (address === loaded && !again) return;
  loaded = address;
  // Replacing the frame keeps the browser's Back button for the component list.
  preview.contentWindow.location.replace(address);
}

function showTab(name) {
  tab = name;
  for (const each of ["preview", "code"]) {
    byId(`panel-${each}`).hidden = each !== name;
    byId(`tab-${each}`).setAttribute("aria-selected", each === name);
  }
}

function show() {
  const demo = current();
  byId("home").hidden = Boolean(demo);
  byId("component").hidden = !demo;
  document.title = demo ? `${demo.name} · Glint` : "Glint: components for GPUI";
  document.body.classList.remove("menu-open");
  if (demo) {
    byId("title").textContent = demo.name;
    byId("crumb").textContent = demo.page;
    byId("summary").textContent = demo.summary;
    highlight(demo.code);
    byId("tab-code").hidden = !demo.code;
    showTab("preview");
    const at = demos.indexOf(demo);
    const neighbours = [["previous", demos[at - 1], "chevron-left"], ["next", demos[at + 1], "chevron-right"]];
    byId("pager").replaceChildren();
    for (const [id, other, arrow] of neighbours) {
      const button = byId(id);
      if (other) button.href = link(other);
      else button.removeAttribute("href");
      if (!other) continue;
      byId("pager").append(element("a", { href: link(other), className: `card ${id}` },
        element("small", {}, id === "previous" ? "Previous" : "Next"),
        element("strong", {}, ...(id === "previous" ? [icon(arrow), other.name] : [other.name, icon(arrow)]))));
    }
  } else {
    home();
  }
  sidebar();
  load();
  byId("nav").querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
  window.scrollTo(0, 0);
}

function search() {
  const words = byId("search").value.trim().toLowerCase();
  const rank = (d) => (d.name.toLowerCase().startsWith(words) ? 0 : d.name.toLowerCase().includes(words) ? 1 : 2);
  found = demos
    .filter((d) => `${d.name} ${d.summary} ${d.page}`.toLowerCase().includes(words))
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 40);
  marked = 0;
  results();
}

function results() {
  const list = byId("results");
  list.replaceChildren(...found.map((demo, at) => {
    const item = element("a", { href: link(demo) }, icon(ICONS[demo.page]),
      element("strong", { textContent: demo.name }), element("small", { textContent: demo.summary }));
    item.classList.toggle("marked", at === marked);
    item.addEventListener("click", () => palette.close());
    return element("li", {}, item);
  }));
  if (!found.length) list.append(element("li", { className: "empty", textContent: "Nothing matches." }));
  list.querySelector(".marked")?.scrollIntoView({ block: "nearest" });
}

function openSearch() {
  if (palette.open) return;
  byId("search").value = "";
  search();
  palette.showModal();
}

function paint() {
  document.documentElement.dataset.theme = theme;
  setIcon(byId("theme"), theme === "dark" ? "sun" : "moon");
}

for (const node of document.querySelectorAll("[data-icon]")) setIcon(node, node.dataset.icon);
for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(byId(button.dataset.copy).textContent);
    // Icon buttons swap their picture, text buttons their words.
    const words = button.querySelector("span:not(.icon)");
    if (words) words.textContent = "Copied";
    else setIcon(button, "check");
    setTimeout(() => {
      if (words) words.textContent = "Copy agent prompt";
      else setIcon(button, "copy");
    }, 1500);
  });
}

byId("open-search").addEventListener("click", openSearch);
byId("search").addEventListener("input", search);
byId("search").addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    marked = (marked + step + found.length) % Math.max(found.length, 1);
    results();
  } else if (event.key === "Enter" && found[marked]) {
    location.hash = link(found[marked]);
    palette.close();
  }
});
// A click outside the box lands on the dialog itself.
palette.addEventListener("click", (event) => event.target === palette && palette.close());
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
});
byId("menu").addEventListener("click", () => document.body.classList.toggle("menu-open"));
byId("scrim").addEventListener("click", () => document.body.classList.remove("menu-open"));
byId("tab-preview").addEventListener("click", () => showTab("preview"));
byId("tab-code").addEventListener("click", () => showTab("code"));
byId("reload").addEventListener("click", () => load(true));
byId("theme").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", theme);
  paint();
  load();
});
window.addEventListener("hashchange", show);

paint();
show();
fetch("demos.json")
  .then((response) => response.json())
  .then((entries) => { demos = entries; show(); })
  .catch(() => { byId("nav").textContent = "The component list did not load. Run build.ps1 and reload."; });
