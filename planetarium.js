/** This controls the planetarium banner on the homepage, providing information on time of day, date, and what the night sky currently looks like in Tamriel.*/

const constellations = [
  
  {
    name: "The Serpent",
    month: 0,
    stars: [[0,0], [15,45], [10,-45], [-25,1], [-26,-5]],
    lines: [[0,1], [0,2], [0,3], [0,4]]
  },
  {
    name: "The Ritual",
    month: 1,
    stars: [[0,0], [25,40], [-20,50], [-35,40], [35,-25], [34,-47], [-10,-55]],
    lines: [[0,1], [1,2], [2,3], [0,4], [4,5], [5,6]]
  },
  {
    name: "The Lover",
    month: 2,
    stars: [[-10,20], [-25,10], [-34,18], [-28,40], [-16, 47], [15,46], [25,30], [15,16], [17,-8], [5, -7], [2, -60], [-23, -45]],
    lines: [[0,1], [1,2], [2,3], [3,4], [4,5], [5,6], [6,7], [7,8], [8,9], [9,10], [10,11]]
  },
  {
    name: "The Lord",
    month: 3,
    stars: [],
    lines: []
  },
  {
    name: "The Mage",
    month: 4,
    stars: [],
    lines: []
  },
  {
    name: "The Shadow",
    month: 5,
    stars: [[25,25], [20,50], [40,-5], [0,-40], [-35,-5]],
    lines: [[0,1], [0,2], [2,3], [3,4]]
  },
  {
    name: "The Steed",
    month: 6,
    stars: [],
    lines: []
  },
  {
    name: "The Apprentice",
    month: 7,
    stars: [[2,0], [0,40], [-16,7], [-14,-4], [20,20], [26,36], [29,5], [9,-18]],
    lines: [[0, 1], [0, 2], [2, 3], [3,0], [0,4], [4,5], [4,6], [6,0], [0,7]] 
  },
  {
    name: "The Warrior",
    month: 8,
    stars: [],
    lines: []
  },
  {
    name: "The Lady",
    month: 9,
    stars: [[25,25], [15,50], [-25,-25], [35,-65]],
    lines: [[0,1], [0,2], [2,3]]
  },
  {
    name: "The Tower",
    month: 10,
    stars: [],
    lines: []
  },
  {
    name: "The Atronach",
    month: 11,
    stars: [],
    lines: []
  },
    {
    name: "The Thief",
    month: 12,
    stars: [[0,0,6,"#9a7bb0"], [1,12], [-8, 12], [15,40], [-40, 4], [-15,-10], [-20,-20], [80,40], [95,-10], [35,3.5], [48,-15], [34,-27], [-10,-55], [5,-70], [46,-35], [65,-9], [70,-37], [90,-45], [95,-47], [100,-48]],
    // The brightest star in the Thief constellation is actually Arkay.
    lines: [[0,1], [0,2], [1,2], [1,3], [2,3], [0,4], [0,5], [5,6], [0,7], [7,8], [0,9], [9,10], [10,11], [0,11], [11,14], [11,12], [12,13], [9,15], [15,16], [16,17], [17,18], [18,19]]
  },
];

const svgNS = "http://www.w3.org/2000/svg";
const sky = document.getElementById("sky");
const dial = document.getElementById("moon-dial");

function make(tag, attrs, parent) {
  const el = document.createElementNS(svgNS, tag);
  for (const key in attrs) el.setAttribute(key, attrs[key]);
  parent.appendChild(el);
  return el;
}

// The wide lens: its frame, and a clip so nothing spills outside it
const LENS = "M -300 0 Q 0 -140 300 0 Q 0 140 -300 0 Z";
const lensClip = make("clipPath", { id: "lensClip" }, sky);
make("path", { d: LENS }, lensClip);
make("path", { d: LENS, fill: "#000" }, sky);
const inside = make("g", { "clip-path": "url(#lensClip)" }, sky);

// Orrery arcs. The middle one is the track the constellations ride.
for (const [d, opacity] of [
  ["M -300 24 Q 0 -40 300 24", 0.45],
  ["M -300 -6 Q 0 -110 300 -6", 0.2],
  ["M -300 54 Q 0 30 300 54", 0.2]
]) {
  make("path", { d, fill: "none", stroke: "#c5a35a", "stroke-opacity": opacity }, inside);
}
const wheel = make("g", {}, inside);
make("path", { d: LENS, fill: "none", stroke: "#c5a35a", "stroke-width": 1.5 }, sky);

function middle(values) {
  return (Math.min(...values) + Math.max(...values)) / 2;
}

function drawSky() {
  wheel.innerHTML = "";

  const now = new Date(); // change to | const now = TEST_DATE ?? new Date(); | for testing.
  const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const progress = (now.getDate() - 1 + now.getHours() / 24) / days;
  const position = now.getMonth() + 1 + progress - 0.5;

  // Azura's Star: fixed on the right, lit only May through July (the Steed)
  if (now.getMonth() >= 4 && now.getMonth() <= 6) {
    make("circle", { class: "star azura", cx: 150, cy: 38, r: 4.5, fill: "#8fc7ff" }, wheel);
  }

  for (const c of constellations) {
    if (c.month === 0 || c.stars.length === 0) continue;

    // distance from center, in months (wraps around the year)
    const d = ((c.month - position + 6) % 12 + 12) % 12 - 6;
    if (Math.abs(d) > 1.5) continue;

    const x = d * 150;
    const y = -8 + d * d * 8; // follows the middle arc
    const xs = c.stars.map(s => s[0]);
    const ys = c.stars.map(s => s[1]);
    const cx = middle(xs);
    const cy = middle(ys);
    // shrink each constellation to fit; smaller toward the edges
    const widest = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    const scale = (80 - Math.abs(d) * 30) / widest;

    const group = make("g", {
      transform: `translate(${x}, ${y}) scale(${scale}, ${-scale}) translate(${-cx}, ${-cy})`
    }, wheel);

    for (const [a, b] of c.lines) {
      const [x1, y1] = c.stars[a];
      const [x2, y2] = c.stars[b];
      make("line", { x1, y1, x2, y2, stroke: "rgba(255,255,255,0.3)", "stroke-width": 2 }, group);
    }

    for (const [sx, sy, r = 4, color] of c.stars) {
      make("circle", { class: color ? "planet" : "star", cx: sx, cy: sy, r, fill: color || "#fff" }, group);
    }
  }
}

const TEST_DATE = null; // e.g. new Date(2027, 0, 7, 12), where the format is year, month, day, hour. Use this to change date for testing.
// Reference: Serpent appears in the sky on (2027, 0, 7, 12)
// Reference: Azura's Star is visible (2027, 5, 15, 12)
drawSky();
setInterval(drawSky, 10 * 60 * 1000); // refresh every 10 minutes





// Draw the moons.

const SECUNDA_DAYS = 8;
const MASSER_DAYS = 29.53059;
const moons = make("g", {}, dial);

// p: 0 = new, 0.5 = full
function drawPhase(x, y, r, p, color, parent) {
  const g = make("g", { transform: `translate(${x}, ${y})` }, parent);
  make("circle", { r, fill: "#2a2a33" }, g);

  const k = Math.cos(2 * Math.PI * p);
  const sweep = k > 0 ? 0 : 1;
  make("path", {
    d: `M 0 ${-r} A ${r} ${r} 0 0 1 0 ${r} A ${Math.abs(k) * r} ${r} 0 0 ${sweep} 0 ${-r}`,
    fill: color,
    transform: p > 0.5 ? "scale(-1, 1)" : ""
  }, g);
}

function drawMoons() {
  moons.innerHTML = "";
  make("circle", { r: 32, fill: "#000" }, moons);

  const days = (Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
  // change Date.now to (TEST_DATE ?? new Date()).getTime() for testing.
  const masser = (days / MASSER_DAYS) % 1;
  const secunda = (days / SECUNDA_DAYS) % 1;

  const angle = secunda * 2 * Math.PI;
  const x = Math.sin(angle) * 24;
  const y = Math.cos(angle) * 4;
  const inFront = Math.cos(angle) > 0;

 const overlapping = Math.abs(x) < 15;
const drawSecunda = () => drawPhase(x, y, 6, secunda, "#e6d8a3", moons);

drawPhase(0, 0, 15, masser, "#a8503c", moons);

if (inFront) {
  // Secunda's shadow, trimmed to Masser's disk
  const clip = make("clipPath", { id: "masserClip" }, moons);
  make("circle", { r: 15 }, clip);
  make("circle", {
    cx: x + 5, cy: y + 4, r: 6,
    fill: "rgba(0,0,0,0.75)", "clip-path": "url(#masserClip)"
  }, moons);
  drawSecunda();
} else if (overlapping) {
  // behind Masser: just an outline
  make("circle", {
    cx: x, cy: y, r: 6,
    fill: "none", stroke: "#e6d8a3", "stroke-width": 1
  }, moons);
} else {
  drawSecunda(); // behind, but off to the side
}

  // the gold ring that holds both moons
  make("circle", { r: 32, fill: "none", stroke: "#c5a35a" }, moons);
}

drawMoons();
setInterval(drawMoons, 10 * 60 * 1000);


// The Serpent: shows when Masser is nearly new and Secunda passes in front.
// On those days it crosses the whole lens between midnight and midnight.

const serpent = make("g", {}, inside);

function drawSerpent() {
  serpent.innerHTML = "";

 const now = new Date(); // change to | const now = TEST_DATE ?? new Date(); | for testing.
  // judge the whole day by its noon, so it doesn't vanish partway through
  const noon = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  const days = (noon - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
  const masser = (days / MASSER_DAYS) % 1;
  const secunda = (days / SECUNDA_DAYS) % 1;

  const fromNew = Math.min(masser, 1 - masser); // 0 = exactly new
  const inFront = Math.cos(secunda * 2 * Math.PI) > 0;
  if (fromNew >= 0.077 || !inFront) return;

  const c = constellations.find(s => s.month === 0);
  const t = (now.getHours() * 60 + now.getMinutes()) / 1440; // 0 to 1 across the day
  const x = -250 + 500 * t;
  const y = -5 + 14 * Math.sin(t * 6 * Math.PI); // slithering path
  const cx = middle(c.stars.map(s => s[0]));
  const cy = middle(c.stars.map(s => s[1]));

  const group = make("g", {
    transform: `translate(${x}, ${y}) scale(0.5, -0.5) translate(${-cx}, ${-cy})`,
    opacity: 1 - fromNew * 6 // brightest when Masser is darkest
  }, serpent);

  for (const [a, b] of c.lines) {
    const [x1, y1] = c.stars[a];
    const [x2, y2] = c.stars[b];
    make("line", { x1, y1, x2, y2, stroke: "#7fb8a4", "stroke-opacity": 0.5, "stroke-width": 2 }, group);
  }
  for (const [sx, sy] of c.stars) {
    make("circle", { class: "star", cx: sx, cy: sy, r: 5, fill: "#7fb8a4" }, group);
  }
}

drawSerpent();
setInterval(drawSerpent, 60 * 1000); // every minute
