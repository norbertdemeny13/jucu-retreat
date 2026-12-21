import { scenes, outside, inside, cabinViews, grounds } from "./scenes.js";
const $ = (q) => document.querySelector(q),
  body = document.body,
  gallery = $("article"),
  views = $("#views"),
  dialog = $("#directory"),
  pointers = $("#pointers"),
  reel = $(".reel"),
  tourUI = $("#tourUI"),
  veil = $("#veil"),
  menuViews = [...$("nav select").options].map((o) => o.text);
const reduced = matchMedia("(prefers-reduced-motion: reduce)"),
  pause = (ms) => new Promise((r) => setTimeout(r, reduced.matches ? 0 : ms));
let current = "lake",
  frame = $(".frame"),
  tour,
  tourPromise,
  busy = false,
  sceneRequest = 0,
  inspect = false,
  playing = false,
  showNotice,
  activeCabin = 0;
function msg(t) {
  let node = $("#notice");
  node.hidden = false;
  node.textContent = t;
  clearTimeout(showNotice);
  showNotice = setTimeout(() => (node.hidden = true), 4700);
}
const icon = (id) => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
function button(parent, text, action, cl = "") {
  const e = document.createElement("button");
  e.type = "button";
  e.className = cl;
  e.innerHTML = text;
  e.onclick = action;
  parent.append(e);
  return e;
}
function address(hash) {
  history.replaceState(
    null,
    "",
    location.pathname + location.search + (hash ? "#" + hash : ""),
  );
}
const cabinSelect = $("#cabin");
function imageKey(id) {
  const style = activeCabin % 3;
  if (id === "bed") return ["bed", "olive", "rust"][style];
  if (id === "living" || id === "kitchen")
    return id + ["", "olive", "rust"][style];
  return id;
}
function menuPhotos() {
  $("#pictures").replaceChildren();
  for (const id of Object.keys(scenes))
    button($("#pictures"), photoLabel(id), () => picture(id));
}
cabinSelect.onchange = () => {
  activeCabin = Number(cabinSelect.value);
  picture(current);
};
function photoLabel(id) {
  return (
    '<img src="assets/' +
    imageKey(id) +
    '-sm.webp" alt=""><span>' +
    scenes[id].title +
    "</span>"
  );
}
function closeMenu() {
  if (dialog.open) dialog.close();
}
$("#menu").onclick = () => {
  tour?.stop();
  menuPhotos();
  dialog.showModal();
  dialog.scrollTop = 0;
};
$("#dismiss").onclick = closeMenu;
dialog.addEventListener("click", (e) => {
  if (e.clientX < dialog.getBoundingClientRect().left) closeMenu();
});
cabinViews.forEach((v, i) =>
  button($("#lofts"), "P" + (i + 1) + " · Loft", () => go(v, "cabin", "loft")),
);
menuViews.forEach((title, i) =>
  button($("#places"), title, () => go(i, i < 2 || i >= 12 ? "orbit" : "walk")),
);
for (const b of document.querySelectorAll("[data-tour]"))
  b.onclick = () => go(b.dataset.tour === "orbit" ? 0 : 2, b.dataset.tour);
function choose(id) {
  if (typeof id === "number") return go(id, id >= 12 ? "orbit" : "walk");
  if (id === "parking") return go(12, "orbit");
  picture(id);
}
function pins() {
  pointers.replaceChildren();
  scenes[current].points.forEach(([x, y, dest]) => {
    const label =
      typeof dest === "number"
        ? menuViews[dest]
        : dest === "parking"
          ? "Parking"
          : scenes[dest].title;
    let e = button(
      pointers,
      icon("cross") + "<span>" + label + "</span>",
      () => choose(dest),
      "pin",
    );
    e.setAttribute("aria-label", label);
    e.x = x * 0.01;
    e.y = y * 0.01;
  });
}
const album = () =>
  inside.includes(current)
    ? inside.filter((key) => key !== "loft")
    : grounds.includes(current)
      ? grounds
      : outside;
function updateGallery() {
  let room = inside.includes(current),
    s = scenes[current];
  body.classList.toggle("interior", room);
  gallery.dataset.scene = current;
  $("#eyebrow").hidden = room;
  $(".suite").hidden = !room;
  cabinSelect.value = String(activeCabin);
  $("#enter").hidden = room;
  $("#upper").hidden = !room;
  $("#upper span").textContent = current === "loft" ? "Downstairs" : "Loft";
  $("#eyebrow").textContent = grounds.includes(current)
    ? "Jucu Retreat"
    : "Six cabins";
  $("h1").innerHTML =
    current === "lake"
      ? "Jucu <em>Retreat</em>"
      : s.title.includes(" ")
        ? s.title.replace(/ (\S+)$/, " <em>$1</em>")
        : "<em>" + s.title + "</em>";
  $("#visit span").textContent = room ? "Exit cabin" : "Inside cabin";
  $("#start span").textContent = ["cars", "aerial"].includes(current)
    ? "Explore in 3D"
    : "Walk in 3D";
  reel.replaceChildren();
  for (const id of album()) {
    let e = button(reel, photoLabel(id), () => picture(id), "shot");
    e.setAttribute("aria-pressed", String(id === current));
  }
  pins();
  layout();
}
let pan = 0,
  dx = 0,
  dy = 0,
  rect = {},
  move = 0,
  targetX = 0,
  targetY = 0;
function layout() {
  if (playing) return;
  const w = innerWidth,
    h = innerHeight,
    ratio =
      frame.firstElementChild.naturalWidth /
        frame.firstElementChild.naturalHeight || 1.777;
  let f = scenes[current].focus;
  const keep = inspect;
  let scale =
    (keep ? Math.min : Math.max)(w / ratio, h) *
    (keep || reduced.matches ? 1 : 1.027);
  const width = scale * ratio,
    height = scale;
  let left =
      (w - width) *
      (keep ? 0.5 : current === "lake" && w / h > 1.45 ? 0.51 : f[0]),
    top = (h - height) * (keep ? 0.5 : f[1]);
  if (!keep && w / h < 0.85 && current === "lake") top = h - height;
  pan = keep ? 0 : Math.min(-left, Math.max(w - width - left, pan));
  rect = { width, height, left, top, w, h };
  Object.assign(frame.style, {
    width: width + "px",
    height: height + "px",
    top: top + "px",
    left: left + "px",
    right: "auto",
    bottom: "auto",
  });
  place();
}
function place() {
  let { width, height, left, top, w, h } = rect;
  let x = pan + dx,
    y = dy;
  if (!inspect) {
    x = Math.min(-left, Math.max(w - left - width, x));
    y = Math.min(-top, Math.max(h - top - height, y));
  }
  frame.style.transform = "translate3d(" + x + "px," + y + "px,0)";
  const hero = $(".hero").getBoundingClientRect();
  for (const pin of pointers.children) {
    let a = left + width * pin.x + x,
      b = top + height * pin.y + y;
    pin.hidden =
      a < 24 ||
      a > w - 24 ||
      b < 75 ||
      b > h - 125 ||
      (b > hero.top - 30 && a < hero.right + 15);
    pin.style.left = a + "px";
    pin.style.top = b + "px";
  }
}
function drift() {
  if (playing || inspect) return void (move = 0);
  dx += (targetX - dx) * 0.055;
  dy += (targetY - dy) * 0.055;
  place();
  move =
    Math.abs(targetX - dx) + Math.abs(targetY - dy) > 0.12
      ? requestAnimationFrame(drift)
      : 0;
}
document.addEventListener("pointermove", (e) => {
  if (
    e.pointerType !== "mouse" ||
    e.buttons ||
    playing ||
    inspect ||
    dialog.open ||
    reduced.matches
  )
    return;
  targetX = (0.5 - e.clientX / innerWidth) * 18;
  targetY = (0.5 - e.clientY / innerHeight) * 12;
  if (!move) move = requestAnimationFrame(drift);
});
addEventListener("resize", layout);
frame.firstElementChild.addEventListener("load", layout);
function fullImage(on) {
  inspect = on;
  body.classList.toggle("inspected", on);
  dx = dy = pan = 0;
  layout();
}
$("#inspect").onclick = () => fullImage(true);
$("#backImage").onclick = () => fullImage(false);
async function picture(id, save = true) {
  closeMenu();
  if (!scenes[id] || busy) return;
  const ticket = ++sceneRequest;
  if (playing) {
    busy = true;
    veil.classList.add("active");
    await pause(310);
    tour.close();
    playing = false;
    body.classList.remove("playing");
    tourUI.hidden = true;
    gallery.hidden = false;
  }
  if (inspect) fullImage(false);
  if (id !== current || imageKey(id) !== (frame.dataset.asset || "lake")) {
    let next = document.createElement("div"),
      image = new Image();
    next.className = "frame";
    next.dataset.asset = imageKey(id);
    image.src = "assets/" + imageKey(id) + ".webp";
    image.alt = scenes[id].alt;
    next.append(image);
    if (id === "path") {
      let plates = new Image();
      plates.src = "assets/plates.svg";
      plates.alt = "";
      next.append(plates);
    }
    try {
      await image.decode();
    } catch (e) {
      if (!image.naturalWidth) {
        busy = false;
        veil.classList.remove("active");
        return msg("This view could not load. Try again.");
      }
    }
    if (ticket !== sceneRequest) return;
    const old = frame;
    frame = next;
    current = id;
    pan = 0;
    views.append(next);
    updateGallery();
    next.offsetWidth;
    next.classList.add("current");
    setTimeout(() => old.remove(), 1100);
    if (!reduced.matches)
      $("h1").animate(
        [
          { opacity: 0, translate: "0 10px" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 500, easing: "ease-out" },
      );
  } else updateGallery();
  if (save)
    address(
      id === "lake"
        ? ""
        : inside.includes(id) && activeCabin
          ? id + "-" + (activeCabin + 1)
          : id,
    );
  setMix();
  veil.classList.remove("active");
  busy = false;
}
function change(step) {
  if (playing || busy || dialog.open) return;
  const list = inside.includes(current) ? inside : album();
  picture(list[(list.indexOf(current) + step + list.length) % list.length]);
}
let drag;
views.onpointerdown = (e) => {
  drag = { x: e.clientX, y: e.clientY, pan };
  views.setPointerCapture(e.pointerId);
};
views.onpointermove = (e) => {
  if (drag && !inspect) {
    pan = drag.pan + e.clientX - drag.x;
    layout();
  }
};
views.onpointerup = (e) => {
  if (!drag) return;
  const x = e.clientX - drag.x,
    y = e.clientY - drag.y;
  drag = null;
  if (inspect) return fullImage(false);
  if (Math.abs(y) > 55 && Math.abs(y) > Math.abs(x)) change(y < 0 ? 1 : -1);
  else if (Math.abs(x) > 64 && rect.width < innerWidth * 1.25)
    change(x < 0 ? 1 : -1);
};
views.onlostpointercapture = () => (drag = null);
let lastScroll = -1e3;
gallery.addEventListener(
  "wheel",
  (e) => {
    if (
      e.ctrlKey ||
      Math.abs(e.deltaY) < 20 ||
      performance.now() - lastScroll < 1050 ||
      inspect
    )
      return;
    lastScroll = performance.now();
    change(e.deltaY > 0 ? 1 : -1);
  },
  { passive: true },
);
addEventListener("keydown", (e) => {
  if (
    e.target === cabinSelect ||
    dialog.open ||
    playing ||
    busy ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey
  )
    return;
  if (e.key === "Escape") {
    if (inspect) fullImage(false);
    else if (current !== "lake") picture("lake");
  }
  if (e.key === "ArrowRight") change(1);
  if (e.key === "ArrowLeft") change(-1);
});
$("#brand").onclick = () => picture("lake");
$("#visit").onclick = () => {
  picture(inside.includes(current) ? "lake" : "living");
};
$("#upper").onclick = () => picture(current === "loft" ? "living" : "loft");
$("#enter").onclick = () => go(0, "orbit");
const start = () =>
  inside.includes(current)
    ? go(cabinViews[activeCabin], "cabin", current)
    : current === "pond"
      ? go(10)
      : current === "cars"
        ? go(12, "orbit")
        : current === "trail"
          ? go(11)
          : current === "playground"
            ? go(6)
            : current === "aerial"
              ? go(1, "orbit")
              : go(2);
$("#start").addEventListener("click", start);
const marks = [];
function markers() {
  const positions = tour.cabins.map(([x, z], i) => [
    x,
    6.6,
    z,
    "P" + (i + 1),
    cabinViews[i],
  ]);
  positions.push(
    [78, 1, -4, "P7", 10],
    [0, 4, 0, "Play area", 6],
    [-64, 4, -8, "Parking", 12],
  );
  for (let [x, y, z, name, index] of positions) {
    const node = button(
      $("#markers"),
      name.length > 2 ? icon("cross") + "<span>" + name + "</span>" : name,
      () => go(index, index === 12 ? "orbit" : "walk"),
      "pin",
    );
    node.setAttribute("aria-label", menuViews[index]);
    marks.push({ node, x, y, z });
  }
}
function renderUI(camera, i, ns, walking) {
  if (!tour || !playing) return;
  const occupied = [];
  for (const { node, x, y, z } of marks) {
    node.hidden = true;
    if (walking || camera.position.y < 30) continue;
    const p = tour.project(x, y, z),
      a = ((p.x + 1) * innerWidth) / 2,
      b = ((1 - p.y) * innerHeight) / 2;
    if (
      p.z < 0 ||
      p.z > 1 ||
      a < 20 ||
      a > innerWidth - 20 ||
      b < 100 ||
      b > innerHeight - 115 ||
      occupied.some(([u, v]) => Math.hypot(u - a, v - b) < 41)
    )
      continue;
    occupied.push([a, b]);
    node.style.left = a + "px";
    node.style.top = b + "px";
    node.hidden = false;
  }
  if (ns >= 0) activeCabin = ns;
  setMix();
}
function preload() {
  if (!tourPromise) tourPromise = import("./scene/tour.js");
  return tourPromise;
}
async function go(index, mode = "walk", room = "living", save = true) {
  closeMenu();
  if (busy) return;
  sceneRequest++;
  busy = true;
  veil.classList.add("active");
  $("#veil span").textContent =
    mode === "cabin"
      ? "Entering the cabin"
      : mode === "orbit"
        ? "Jucu Retreat"
        : "Entering the meadow";
  try {
    await pause(330);
    if (!tour) {
      const module = await preload();
      tour = module.createTour({
        frame: renderUI,
        exporting: (on) => {
          $("#save").disabled = on;
          $("#save").textContent = on ? "Saving…" : "GLB";
        },
        error: msg,
        lost: () => {
          busy = false;
          picture("lake");
          msg("The 3D view was interrupted. The images are still available.");
        },
      });
      markers();
      await Promise.race([tour.ready, pause(5200)]);
    }
    if (inspect) fullImage(false);
    playing = true;
    gallery.hidden = true;
    tourUI.hidden = false;
    body.classList.add("playing");
    tour.show(index, mode, room);
    if (save)
      address(
        mode === "cabin"
          ? (room === "loft" ? "loft" : "cabin") +
              (cabinViews.indexOf(index) + 1) +
              (["living", "loft"].includes(room) ? "" : "-" + room)
          : index === 12
            ? "parking"
            : mode === "walk" && index === 2
              ? "walk"
              : mode + "-" + index,
      );
    setMix();
    await new Promise((r) =>
      requestAnimationFrame(() => requestAnimationFrame(r)),
    );
  } catch (err) {
    console.error(err);
    playing = false;
    gallery.hidden = false;
    tourUI.hidden = true;
    body.classList.remove("playing");
    tourPromise = null;
    msg(
      "The 3D tour needs WebGL 2. Explore the images here or try a different browser.",
    );
  } finally {
    veil.classList.remove("active");
    busy = false;
  }
}
$("#photos").onclick = () => {
  const state = tour.state();
  picture(
    state.indoors
      ? ["loft", "overlook", "down", "stairs"].includes(state.room)
        ? "loft"
        : inside.includes(state.room)
          ? state.room
          : "living"
      : state.index < 2
        ? "aerial"
        : state.index === 10
          ? "pond"
          : state.index >= 12
            ? "cars"
            : state.index === 6
              ? "playground"
              : state.index === 2
                ? "arrive"
                : state.index === 11
                  ? "trail"
                  : "porch",
  );
};
const audioButton = $("#audio");
let audio,
  tracks = [],
  audioOn = false,
  mixKey;
// The same centreline and terrace coordinates as the walking model.
// Each half-second slice is a different field recording or layered surface.
const updateFootsteps = (() => {
  const cabins = [
    [-45, -7, -0.34],
    [-26, 0, 1.57],
    [-4, -11, -1.57],
    [15, -9, -0.15],
    [30, 1, 3.06],
    [46, -9, 0.1],
  ];
  const trail = [
    [-54, -5],
    [-51, 0],
    [-43, 1],
    [-33, -7],
    [-25, -8],
    [-15, -7],
    [-6, -5],
    [1, -6],
    [6, -4],
    [9, 2],
    [15, 3],
    [21, -2],
    [24, -10],
    [29, -13],
    [36, -11],
    [39, -4],
    [45, 0],
    [53, -1],
    [57, -6],
    [60, -14],
    [73, -15],
    [96, -15],
  ];
  const { min, max, abs, hypot, sin, cos, random } = Math;
  const samples = [],
    stepways = [];
  const project = (x, z, [a, b], [c, d]) => {
    const f = max(
      0,
      min(
        1,
        ((x - a) * (c - a) + (z - b) * (d - b)) /
          ((c - a) ** 2 + (d - b) ** 2 || 1),
      ),
    );
    return [a + f * (c - a), b + f * (d - b)];
  };
  // Centripetal Catmull-Rom interpolation to match the bends well away from control points.
  for (let i = 0; i < trail.length - 1; i++) {
    const b = trail[i],
      c = trail[i + 1];
    const a = trail[i - 1] || b.map((v, k) => 2 * v - c[k]),
      d = trail[i + 2] || c.map((v, k) => 2 * v - b[k]);
    const knot = (p, q) => Math.sqrt(hypot(p[0] - q[0], p[1] - q[1]));
    const A = knot(a, b),
      B = knot(b, c),
      C = knot(c, d);
    for (let n = 0; n < 10; n++) {
      const t = n / 10,
        w = 1 - t;
      samples.push(
        b.map((v, k) => {
          const m =
            B * ((v - a[k]) / A - (c[k] - a[k]) / (A + B) + (c[k] - v) / B);
          const h =
            B * ((c[k] - v) / B - (d[k] - v) / (B + C) + (d[k] - c[k]) / C);
          return (
            (1 + 2 * t) * w * w * v +
            t * w * w * m +
            (3 - 2 * t) * t * t * c[k] -
            t * t * w * h
          );
        }),
      );
    }
  }
  samples.push(trail.at(-1));
  for (const [x, z, r] of cabins) {
    const from = [x + 5 * sin(r), z + 5 * cos(r)];
    const dist = ([a, b]) => hypot(a - from[0], b - from[1]);
    stepways.push([
      from,
      samples.reduce((a, b) => (dist(a) < dist(b) ? a : b)),
    ]);
  }
  function surfaceAt(state) {
    const { x, z, room, indoors, guide } = state;
    if (indoors) return room === "bath" ? 3 : room === "bed" ? 4 : 2;
    if (
      (x > 57.99 && x < 61.84 && z > -9.35 && z < 1.35) ||
      (x >= 61.84 && x < 63.85 && (abs(z + 8) < 1.32 || abs(z) < 0.86)) ||
      ([70, 78, 86].some((p) => abs(p - x) < 1.33) && z >= -14 && z < -10.16)
    )
      return 2;
    for (const [a, b, r] of cabins) {
      const u = (x - a) * cos(r) - (z - b) * sin(r),
        v = (x - a) * sin(r) + (z - b) * cos(r);
      if (v > 3.1 && v < 6.45 && abs(u) < (v > 6 ? 1.3 : 2.52)) return 2;
    }
    if (guide || hypot(x, z) < 4.5) return 0;
    for (let i = 1; i < samples.length; i++) {
      const p = samples[i];
      if (abs(p[0] - x) > 2.7 || abs(p[1] - z) > 2.7) continue;
      const [a, b] = project(x, z, samples[i - 1], p);
      if (hypot(x - a, z - b) < 1.06) return 0;
    }
    for (const [p, q] of stepways) {
      const [a, b] = project(x, z, p, q);
      if (hypot(x - a, z - b) < 0.66) return 0;
    }
    if (x < -49) {
      const u = (x + 64) * cos(0.25) - (z + 7) * sin(0.25),
        v = (x + 64) * sin(0.25) + (z + 7) * cos(0.25);
      if (
        (abs(u) < 13.5 && abs(v) < 5.5) ||
        (x < -54 && abs(z - (x < -73 ? 0 : (-(x + 73) * 5) / 19)) < 2.52)
      )
        return 3;
    }
    return 1;
  }
  let atlas,
    loading,
    bus,
    prev,
    side = -1,
    time = -1,
    lastMove = -1,
    distance = 0,
    threshold = 0.26;
  const previousSlice = [-1, -1, -1, -1, -1];
  function load() {
    if (!bus) {
      bus = audio.createGain();
      bus.gain.value = 1;
      bus.connect(audio.destination);
    }
    loading = fetch("assets/steps.mp3")
      .then((r) => {
        if (!r.ok) throw Error("Missing footsteps");
        return r.arrayBuffer();
      })
      .then((b) => audio.decodeAudioData(b))
      .then((b) => {
        atlas = b;
      })
      .catch(() => {
        // Ambience stays available on clients where the optional atlas cannot decode.
        setTimeout(() => {
          loading = null;
        }, 30000);
      });
  }
  function play(kind, state, speed, now) {
    let sample = Math.floor(random() * (previousSlice[kind] < 0 ? 5 : 4));
    if (previousSlice[kind] >= 0 && sample >= previousSlice[kind]) sample++;
    previousSlice[kind] = sample;
    side = -side;
    const source = audio.createBufferSource(),
      gain = audio.createGain();
    source.buffer = atlas;
    const fast = speed > 3.5,
      room = state.indoors && state.room !== "porch";
    source.playbackRate.value =
      0.887 + random() * 0.116 + side * 0.013 + (fast ? 0.128 : 0);
    const level =
      [0.212, 0.177, 0.223, 0.181, 0.14][kind] *
      (room ? 0.66 : 1) *
      (0.87 + random() * 0.23) *
      (fast ? 1.18 : 1);
    gain.gain.value = level;
    source.connect(gain);
    const pan = audio.createStereoPanner?.();
    if (pan) {
      pan.pan.value = side * (0.096 + random() * 0.066);
      gain.connect(pan);
      pan.connect(bus);
    } else gain.connect(bus);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      pan?.disconnect();
    };
    source.start(now + 0.005, (kind * 5 + sample) * 0.5, 0.48);
  }
  return function updateFootsteps(state) {
    if (
      !audio ||
      !audioOn ||
      !state?.walking ||
      document.hidden ||
      audio.state !== "running"
    ) {
      if (prev && bus) bus.gain.setTargetAtTime(0, audio.currentTime, 0.015);
      prev = null;
      distance = 0;
      threshold = 0.26;
      lastMove = time = -1;
      return;
    }
    if (!loading) load();
    const now = audio.currentTime;
    if (!prev) {
      bus.gain.setTargetAtTime(1, now, 0.018);
      prev = { x: state.x, z: state.z, t: now };
      return;
    }
    const dt = now - prev.t,
      delta = hypot(state.x - prev.x, state.z - prev.z);
    const jump = delta > 0.8 || delta > 5.85 * dt + 0.15;
    prev.x = state.x;
    prev.z = state.z;
    prev.t = now;
    if (jump || dt > 0.65) {
      distance = 0;
      threshold = 0.26;
      lastMove = -1;
      return;
    }
    if (delta < 0.0004) return;
    if (now - lastMove > 0.47) {
      distance = 0;
      threshold = 0.26;
    }
    lastMove = now;
    distance += delta;
    const speed = min(5, delta / max(0.016, dt)),
      stairs = state.indoors && ["stairs", "down"].includes(state.room);
    if (distance < threshold || now - time < 0.218 || !atlas) return;
    play(surfaceAt(state), state, speed, now);
    distance = min(0.15, distance - threshold);
    time = now;
    threshold =
      (stairs ? 0.378 : state.indoors ? 0.58 : speed > 3.5 ? 1.335 : 1.034) *
      (0.94 + random() * 0.116);
  };
})();

async function sounds() {
  audio ??= new AudioContext();
  await audio.resume();
  if (!tracks.length)
    tracks = await Promise.all(
      ["meadow", "lake"].map(async (name) => {
        const src = audio.createBufferSource(),
          gain = audio.createGain(),
          filter = audio.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 18500;
        filter.Q.value = -0.8;
        gain.gain.value = 0;
        src.buffer = await audio.decodeAudioData(
          await (await fetch("assets/" + name + ".mp3")).arrayBuffer(),
        );
        src.loop = true;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(audio.destination);
        src.start();
        return { gain, filter };
      }),
    );
}
function setMix() {
  if (!tracks.length) return;
  const state = playing ? tour?.state() : null;
  updateFootsteps(state);
  const quiet = state
    ? state.indoors && state.room !== "porch"
    : inside.includes(current) && current !== "porch";
  const water = state
    ? state.walking
      ? Math.max(0, Math.min(1, (state.x - 38) / 20))
      : state.index === 10
        ? 1
        : 0
    : current === "pond"
      ? 1
      : ["porch", "lake"].includes(current)
        ? 0.47
        : 0;
  const levels =
    audioOn && !document.hidden
      ? [quiet ? 0.16 : 0.53 - water * 0.2, water * 0.53]
      : [0, 0];
  const key = levels.map((n) => n.toFixed(2)).join("/");
  if (mixKey === key) return;
  mixKey = key;
  tracks.forEach(({ gain, filter }, i) => {
    gain.gain.setTargetAtTime(levels[i], audio.currentTime, 0.32);
    filter.frequency.setTargetAtTime(
      quiet ? 1650 : 18500,
      audio.currentTime,
      0.19,
    );
  });
}
audioButton.onclick = async () => {
  audioButton.disabled = true;
  try {
    await sounds();
    audioOn = !audioOn;
    audioButton.setAttribute("aria-pressed", audioOn);
    $("#audio span").textContent = audioOn ? "Sound on" : "Sound off";
    setMix();
  } catch (e) {
    msg("Sound is unavailable in this browser.");
  } finally {
    audioButton.disabled = false;
  }
};
document.addEventListener("visibilitychange", setMix);
$("#fullscreen").hidden = !document.fullscreenEnabled;
$("#fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    msg("Full screen is unavailable.");
  }
};
document.addEventListener("fullscreenchange", () => {
  $("#fullscreen use").setAttribute(
    "href",
    document.fullscreenElement ? "#collapse" : "#expand",
  );
  $("#fullscreen").ariaLabel = $("#fullscreen").title =
    document.fullscreenElement ? "Exit full screen" : "Full screen";
});
function route() {
  const hash = location.hash.slice(1);
  const variant = hash.match(/^(porch|living|bed|bath|kitchen|loft)-([1-6])$/);
  if (variant) {
    activeCabin = Number(variant[2]) - 1;
    return picture(variant[1], false);
  }
  if (/^loft[1-6]$/.test(hash))
    return go(cabinViews[Number(hash.slice(-1)) - 1], "cabin", "loft", false);
  if (hash === "upper") return go(3, "cabin", "overlook", false);
  const roomLink = hash.match(
    /^cabin([1-6])(?:-(bed|kitchen|bath|porch|living|stairs|overlook|down))?$/,
  );
  if (roomLink)
    return go(
      cabinViews[Number(roomLink[1]) - 1],
      "cabin",
      roomLink[2] || "living",
      false,
    );
  if (hash === "walk") return go(2, "walk", "living", false);
  if (hash === "parking") return go(12, "orbit", "living", false);
  const m = hash.match(/^(walk|orbit|guide)-(\d+)$/);
  if (m && +m[2] < menuViews.length) return go(+m[2], m[1], "living", false);
  picture(Object.hasOwn(scenes, hash) ? hash : "lake", false);
}
updateGallery();
if (location.hash) route();
addEventListener("hashchange", route);
for (const el of [$("#start"), $("#enter")])
  el.addEventListener(
    "pointerenter",
    () => preload().catch(() => (tourPromise = null)),
    { once: true },
  );
