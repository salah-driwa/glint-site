// The list on the left and one component at a time on the right, chosen by the address after #.
const byId = (id) => document.getElementById(id);
const preview = byId("preview");
let demos = [];
let theme = localStorage.getItem("theme") || "dark";

const current = () => {
  const name = decodeURIComponent(location.hash.slice(1));
  return demos.find((d) => d.name === name) || demos[0];
};

function list() {
  const query = byId("search").value.trim().toLowerCase();
  const nav = byId("nav");
  nav.replaceChildren();
  let page = "";
  for (const demo of demos) {
    if (query && !`${demo.name} ${demo.summary} ${demo.page}`.toLowerCase().includes(query)) continue;
    if (demo.page !== page) {
      page = demo.page;
      nav.append(Object.assign(document.createElement("h3"), { textContent: page }));
    }
    const link = Object.assign(document.createElement("a"), {
      href: `#${encodeURIComponent(demo.name)}`,
      textContent: demo.name,
    });
    if (demo === current()) link.setAttribute("aria-current", "page");
    nav.append(link);
  }
}

function load() {
  const address = `app/index.html?demo=${encodeURIComponent(current().name)}&theme=${theme}`;
  // Replacing the frame keeps the browser's Back button for the component list.
  preview.contentWindow.location.replace(address);
}

function show() {
  const demo = current();
  byId("title").textContent = demo.name;
  byId("summary").textContent = demo.summary;
  byId("code").textContent = demo.code;
  byId("source").hidden = !demo.code;
  document.title = `${demo.name} · Glint`;
  list();
  load();
}

function paint() {
  document.documentElement.dataset.theme = theme;
  byId("theme").textContent = theme === "dark" ? "Light" : "Dark";
}

byId("search").addEventListener("input", list);
byId("reload").addEventListener("click", load);
byId("copy").addEventListener("click", () => navigator.clipboard.writeText(byId("code").textContent));
byId("theme").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", theme);
  paint();
  load();
});
window.addEventListener("hashchange", show);

paint();
fetch("demos.json")
  .then((response) => response.json())
  .then((entries) => { demos = entries; show(); })
  .catch(() => { byId("summary").textContent = "Run build.ps1 first, then serve this folder."; });
