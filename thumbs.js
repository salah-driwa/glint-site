// Wireframe pictures for the component grid: a few dozen drawings, matched to components by name.
// Classes: s soft, m middle, a accent fill, l accent line, o outline.
const box = (x, y, w, h, kind = "s", radius = Math.min(h / 2, 5)) =>
  `<rect class="${kind}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}"/>`;
const bar = (x, y, w, kind = "s", h = 5) => box(x, y, w, h, kind, h / 2);
const dot = (x, y, r = 4, kind = "a") => `<circle class="${kind}" cx="${x}" cy="${y}" r="${r}"/>`;
const path = (d, kind = "l") => `<path class="${kind}" d="${d}"/>`;
const many = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
const lines = (x, y, widths) => widths.map((w, i) => bar(x, y + i * 9, w)).join("");

const DRAWINGS = {
  button: () => lines(45, 20, [70, 55]) + box(36, 50, 42, 16, "a") + box(84, 50, 40, 16, "o"),
  iconButton: () => box(44, 36, 24, 24, "a", 7) + box(72, 36, 24, 24, "o", 7) + box(100, 36, 24, 24, "s", 7) + dot(56, 48, 4, "w") + dot(84, 48, 4, "m") + dot(67, 37, 4),
  splitButton: () => box(42, 38, 56, 20, "a") + box(100, 38, 18, 20, "a") + path("M105 46l4 4l4 -4", "wl") + bar(54, 46, 32, "w", 4),
  pressed: () => box(46, 36, 30, 24, "a", 7) + box(84, 36, 30, 24, "o", 7) + bar(54, 46, 14, "w", 4) + bar(92, 46, 14, "m", 4),
  fab: () => box(30, 18, 100, 60, "o") + lines(40, 28, [60, 44, 52]) + dot(112, 62, 11) + path("M112 57v10M107 62h10", "wl"),
  copy: () => box(30, 36, 100, 24, "o") + bar(40, 45, 54, "m") + box(108, 41, 12, 14, "a", 3) + box(104, 37, 12, 14, "o", 3),
  ripple: () => box(44, 34, 72, 28, "a") + dot(96, 48, 9, "o") + dot(96, 48, 4, "w"),
  shimmer: () => box(44, 36, 72, 24, "a") + path("M72 58l12 -20M82 58l12 -20", "wl"),
  glow: () => box(38, 30, 84, 36, "s", 18) + box(48, 37, 64, 22, "a") + bar(66, 45, 28, "w", 5),
  hold: () => box(42, 36, 76, 24, "s") + box(42, 36, 44, 24, "a") + bar(64, 45, 32, "w", 5),
  slideConfirm: () => box(34, 37, 92, 22, "s", 11) + dot(46, 48, 9) + path("M43 44l4 4l-4 4", "wl") + bar(66, 46, 40, "m", 4),
  stateful: () => box(34, 36, 28, 24, "a") + dot(80, 48, 12, "o") + path("M80 36a12 12 0 0 1 12 12") + dot(112, 48, 12) + path("M107 48l4 4l7 -8", "wl"),
  textLink: () => bar(38, 34, 84) + bar(38, 46, 22) + bar(66, 46, 36, "a") + path("M66 55h36") + bar(108, 46, 14) + bar(38, 62, 60),
  group: () => box(38, 40, 84, 18, "s") + box(66, 41, 30, 16, "a"),
  toggle: () => box(52, 34, 34, 18, "a", 9) + dot(77, 43, 6, "w") + box(52, 58, 34, 18, "s", 9) + dot(61, 67, 6, "w") + bar(94, 40, 26) + bar(94, 64, 20),
  check: () => box(42, 30, 14, 14, "a", 3) + path("M45 37l3 3l5 -6", "wl") + box(42, 54, 14, 14, "s", 3) + lines(64, 30, [56, 34]) + lines(64, 54, [50, 30]),
  radio: () => dot(49, 37, 7, "o") + dot(49, 37, 3.5) + dot(49, 61, 7, "o") + lines(64, 32, [52, 34]) + lines(64, 56, [46, 28]),
  slider: () => bar(34, 46, 92, "s", 6) + bar(34, 46, 52, "a", 6) + dot(86, 49, 8, "o") + bar(34, 30, 30),
  rating: () => many(5, (i) => path(`M${46 + i * 17} 40l3 6l6 1l-4.5 4.5l1 6.5l-5.5 -3l-5.500 3l1 -6.5l-4.5 -4.5l6 -1z`, i < 3 ? "a" : "m")),
  input: () => bar(34, 24, 30) + box(34, 33, 92, 18, "o") + bar(41, 40, 46, "a", 4) + box(34, 57, 92, 18, "o") + bar(41, 64, 34, "s", 4),
  pin: () => many(5, (i) => box(36 + i * 19, 38, 15, 20, "o", 4) + (i < 3 ? dot(43.5 + i * 19, 48, 3) : "")),
  textarea: () => box(34, 24, 92, 48, "o") + lines(42, 33, [70, 58, 36]),
  drop: () => box(34, 24, 92, 48, "dash") + path("M80 56v-18M73 45l7 -7l7 7") + bar(62, 62, 36),
  color: () => many(6, (i) => dot(48 + (i % 3) * 32, 36 + Math.floor(i / 3) * 24, 9, i === 1 ? "a" : i % 2 ? "m" : "s")),
  select: () => box(40, 20, 80, 16, "o") + path("M105 26l4 4l4 -4") + box(40, 40, 80, 40, "s") + bar(47, 47, 44, "a") + lines(47, 58, [56, 38]),
  calendar: () => box(42, 16, 76, 66, "o") + bar(62, 23, 36) + many(20, (i) => dot(53 + (i % 5) * 13.5, 39 + Math.floor(i / 5) * 11, 3.5, i === 7 ? "a" : "s")),
  clock: () => dot(80, 48, 28, "o") + path("M80 30v18l13 9") + dot(80, 48, 3),
  card: () => many(3, (i) => box(24 + i * 39, 22, 34, 52, "o", 5) + box(28 + i * 39, 26, 26, 20, "s", 3) + bar(28 + i * 39, 51, 24) + bar(28 + i * 39, 63, 14, i === 1 ? "a" : "m")),
  split: () => box(34, 24, 36, 48, "a") + box(74, 24, 52, 22, "s") + box(74, 50, 52, 22, "s"),
  grid: () => many(6, (i) => box(36 + (i % 3) * 31, 28 + Math.floor(i / 3) * 24, 26, 19, i === 0 ? "a" : "s", 4)),
  accordion: () => bar(36, 28, 78, "a", 7) + dot(122, 31.5, 4) + lines(36, 40, [72, 52]) + bar(36, 66, 78, "s", 7) + dot(122, 69.500, 4, "s"),
  tabs: () => bar(36, 28, 24, "a") + bar(68, 28, 24) + bar(100, 28, 24) + path("M36 39h24") + box(36, 46, 88, 28, "s"),
  crumbs: () => bar(36, 45, 24) + path("M66 52l6 -9") + bar(78, 45, 24) + path("M108 52l6 -9") + bar(120, 45, 16, "a"),
  pages: () => many(5, (i) => box(36 + i * 19, 40, 15, 15, i === 1 ? "a" : "s", 4)),
  steps: () => path("M46 48h68", "o") + many(3, (i) => dot(46 + i * 34, 48, 9, i < 2 ? "a" : "s") + bar(36 + i * 34, 64, 20)),
  sidebar: () => box(34, 20, 30, 56, "s") + bar(40, 28, 18, "a") + lines(40, 39, [18, 14, 18]) + box(70, 20, 56, 56, "o"),
  menu: () => box(48, 18, 64, 60, "o") + box(53, 24, 54, 13, "s", 4) + bar(58, 28, 32, "a") + lines(58, 43, [40, 32, 36]),
  dialog: () => box(20, 16, 120, 64, "s") + box(44, 26, 72, 44, "w") + bar(54, 34, 44, "a") + bar(54, 44, 50, "m", 4) + box(68, 56, 18, 8, "m") + box(90, 56, 18, 8, "a"),
  drawer: () => box(34, 18, 92, 60, "s") + box(34, 18, 34, 60, "a") + lines(76, 30, [40, 30, 36]),
  popover: () => box(46, 20, 68, 36, "o") + lines(54, 28, [48, 32]) + path("M72 56l8 8l8 -8", "m") + box(62, 68, 36, 12, "a"),
  table: () => box(28, 20, 104, 56, "o") + box(29, 21, 102, 13, "s", 4) + many(3, (i) => bar(36, 41 + i * 12, 30, i === 1 ? "a" : "m", 4) + bar(78, 41 + i * 12, 20, "s", 4) + bar(108, 41 + i * 12, 16, "s", 4)),
  list: () => many(3, (i) => dot(44, 30 + i * 20, 7, i === 0 ? "a" : "s") + bar(58, 25 + i * 20, 58, "m") + bar(58, 33 + i * 20, 36, "s", 4)),
  tree: () => bar(36, 24, 46, "a") + path("M40 33v38h10M40 49h10", "o") + bar(54, 46, 50, "m") + bar(54, 68, 38) ,
  board: () => many(3, (i) => box(30 + i * 36, 20, 30, 58, "s", 4) + box(34 + i * 36, 26, 22, 14, i === 1 ? "a" : "w", 3) + (i < 2 ? box(34 + i * 36, 44, 22, 14, "w", 3) : "")),
  stat: () => box(40, 24, 80, 48, "o") + bar(50, 33, 30) + bar(50, 45, 44, "a", 10) + bar(50, 61, 20, "m", 4) + path("M94 64l8 -8l5 4l8 -10"),
  avatar: () => dot(80, 36, 12, "s") + dot(80, 33, 4) + path("M72 44q8 -8 16 0", "l") + many(4, (i) => dot(62 + i * 12, 66, 8, i === 3 ? "a" : "m")),
  badge: () => box(56, 26, 46, 46, "s") + dot(102, 26, 6) + bar(88, 64, 30, "a", 9),
  chip: () => many(3, (i) => bar(30 + i * 36, 36, 30, i === 0 ? "a" : "s", 12)) + many(2, (i) => bar(48 + i * 36, 56, 30, "s", 12)),
  alert: () => many(3, (i) => box(30, 20 + i * 21, 100, 17, "s", 4) + dot(40, 28.5 + i * 21, 4, i === 0 ? "a" : "m") + bar(50, 26 + i * 21, 62, "m", 4)),
  toast: () => box(20, 16, 120, 64, "o") + box(76, 40, 58, 14, "s", 4) + box(68, 58, 66, 16, "a", 4) + bar(76, 64, 40, "w", 4),
  progress: () => bar(34, 32, 92, "s", 8) + bar(34, 32, 62, "a", 8) + bar(34, 52, 92, "s", 8) + bar(34, 52, 34, "a", 8),
  spinner: () => dot(80, 48, 20, "ring") + path("M80 28a20 20 0 0 1 20 20", "thick"),
  skeleton: () => dot(46, 36, 10, "s") + lines(64, 29, [60, 42]) + box(36, 54, 90, 22, "s"),
  empty: () => box(62, 20, 36, 30, "dash") + bar(52, 58, 56, "m") + box(64, 69, 32, 11, "a"),
  line: () => path("M30 74h102M30 22v52", "o") + path("M34 62l20 -14l18 7l22 -24l16 8l18 -12") + dot(94, 31, 3.500),
  area: () => path("M34 74v-18l22 -12l20 8l24 -22l30 10v34z", "soft") + path("M34 56l22 -12l20 8l24 -22l30 10"),
  bars: () => many(6, (i) => box(36 + i * 16, 74 - [22, 36, 28, 50, 40, 56][i], 10, [22, 36, 28, 50, 40, 56][i], i === 5 ? "a" : "m", 2)),
  donut: () => dot(80, 48, 24, "ring") + path("M80 24a24 24 0 1 1 -21 36", "thick"),
  radar: () => path("M80 18l30 22l-11 36h-38l-11 -36z", "o") + path("M80 30l19 14l-9 22l-20 -4l-6 -20z", "soft"),
  gauge: () => path("M50 66a30 30 0 0 1 60 0", "ringpath") + path("M50 66a30 30 0 0 1 43 -27", "thick") + path("M80 66l12 -20") + dot(80, 66, 4),
  scatter: () => path("M30 74h102M30 22v52", "o") + many(9, (i) => dot(42 + i * 10, 62 - ((i * 17) % 34), 3.500, i % 3 ? "m" : "a")),
  candles: () => many(6, (i) => path(`M${43 + i * 15} ${26 + ((i * 11) % 18)}v40`, "o") + box(39 + i * 15, 38 + ((i * 11) % 18), 8, 18, i % 2 ? "m" : "a", 1)),
  funnel: () => many(4, (i) => box(36 + i * 11, 22 + i * 14, 88 - i * 22, 11, i === 0 ? "a" : i === 1 ? "m" : "s", 3)),
  treemap: () => box(32, 20, 48, 56, "a", 3) + box(83, 20, 45, 30, "m", 3) + box(83, 53, 20, 23, "s", 3) + box(106, 53, 22, 23, "s", 3),
  text: () => bar(34, 30, 92, "m", 10) + bar(34, 46, 46, "a", 10) + bar(86, 46, 3, "a", 10) + bar(34, 64, 70),
  background: () => box(24, 14, 112, 68, "s", 8) + path("M24 58q28 -26 56 -6t56 -16", "l") + path("M24 70q32 -18 62 -2t50 -8", "o") + dot(108, 32, 7),
  carousel: () => box(36, 32, 28, 32, "s") + box(66, 28, 34, 40, "a") + box(102, 32, 28, 32, "s") + dot(28, 48, 4) + dot(138, 48, 4),
  chat: () => box(30, 22, 68, 18, "s", 8) + box(62, 46, 68, 18, "a", 8) + bar(70, 53, 46, "w", 4) + box(30, 70, 34, 12, "s", 6),
  code: () => box(30, 18, 100, 60, "o") + bar(40, 28, 22, "a") + bar(66, 28, 30) + bar(48, 40, 46, "m") + bar(48, 52, 30) + bar(40, 64, 16, "a"),
};

// First match wins.
const BY_NAME = [
  [/linechart|sparkline/i, "line"], [/areachart/i, "area"], [/barchart|stackedbar|barslist/i, "bars"],
  [/donut|pie|radial/i, "donut"], [/radar/i, "radar"], [/gauge|liquid/i, "gauge"], [/scatter/i, "scatter"],
  [/candle/i, "candles"], [/funnel/i, "funnel"], [/treemap|heatmap/i, "treemap"],
  [/iconbutton/i, "iconButton"], [/splitbutton/i, "splitButton"], [/togglebutton/i, "pressed"],
  [/floatingaction/i, "fab"], [/copybutton/i, "copy"], [/ripple/i, "ripple"], [/shimmer/i, "shimmer"],
  [/glowbutton/i, "glow"], [/holdto/i, "hold"], [/slidetoconfirm/i, "slideConfirm"],
  [/statefulbutton/i, "stateful"], [/^link$/i, "textLink"],
  [/buttongroup|segmented|togglegroup/i, "group"], [/switch/i, "toggle"],
  [/checkbox|todo|checklist/i, "check"], [/radio/i, "radio"], [/slider|dial|compare/i, "slider"],
  [/rating/i, "rating"], [/stepper|steps|wizard/i, "steps"], [/chip|tag(?!s?input)|badge ?group/i, "chip"],
  [/pin|otp/i, "pin"], [/textarea|composer|promptinput/i, "textarea"], [/dropzone|upload/i, "drop"],
  [/color/i, "color"], [/calendar|datepicker|daterange|schedule/i, "calendar"], [/time|clock|countdown/i, "clock"],
  [/select|combobox|picker|autocomplete|cascader|transfer/i, "select"],
  [/field|input|form|search/i, "input"], [/button|link/i, "button"],
  [/accordion|collaps/i, "accordion"], [/tabs|tab ?bar/i, "tabs"], [/breadcrumb/i, "crumbs"],
  [/pagination/i, "pages"], [/sidebar|navrail|appshell|split|resizable/i, "sidebar"],
  [/menu|command|navbar|dock/i, "menu"], [/dialog|modal|lightbox|tour/i, "dialog"],
  [/drawer|sheet/i, "drawer"], [/popover|tooltip|hovercard|popconfirm/i, "popover"],
  [/table|datagrid|descriptions/i, "table"], [/tree/i, "tree"], [/kanban|board/i, "board"],
  [/stat|metric|kpi/i, "stat"], [/avatar|user/i, "avatar"], [/badge|indicator/i, "badge"],
  [/toast|notification|snackbar/i, "toast"], [/alert|callout|banner/i, "alert"],
  [/progress|meter|ring/i, "progress"], [/spinner|loader|loading/i, "spinner"], [/skeleton/i, "skeleton"],
  [/empty|result/i, "empty"], [/carousel|marquee|stackcard|cardstack/i, "carousel"],
  [/chat|message|bubble|conversation|reasoning|thinking/i, "chat"], [/code|diff|terminal|snippet/i, "code"],
  [/bento|grid|masonry/i, "grid"], [/card|panel/i, "card"], [/list|timeline|feed|sortable|swipe/i, "list"],
];
const BY_PAGE = {
  "Actions": "button", "Controls": "toggle", "Inputs": "input", "Pickers": "select",
  "Date and time": "calendar", "Layout": "split", "Navigation": "menu", "Overlays": "dialog",
  "Data display": "list", "Charts": "bars", "Feedback": "alert", "Text effects": "text",
  "Motion and cards": "card", "Backgrounds": "background", "AI and chat": "chat",
};

function thumbnail(demo) {
  // Text effects and backgrounds are all one kind, whatever their names say.
  const whole = demo.page === "Text effects" || demo.page === "Backgrounds";
  const match = !whole && BY_NAME.find(([pattern]) => pattern.test(demo.name));
  const kind = match ? match[1] : BY_PAGE[demo.page];
  return `<svg viewBox="0 0 160 96" aria-hidden="true"><path class="guide" d="M12 22h136M12 74h136M42 8v80M118 8v80"/>${DRAWINGS[kind]()}</svg>`;
}
