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
    stars: [[0,0], [1,12], [-8, 12], [15,40], [-40, 4], [-15,-10], [-20,-20], [80,40], [95,-10], [35,3.5], [48,-15], [34,-27], [-10,-55], [5,-70], [46,-35], [65,-9], [70,-37], [90,-45], [95,-47], [100,-48]],
    lines: [[0,1], [0,2], [1,2], [1,3], [2,3], [0,4], [0,5], [5,6], [0,7], [7,8], [0,9], [9,10], [10,11], [0,11], [11,14], [11,12], [12,13], [9,15], [15,16], [16,17], [17,18], [18,19]]
  },
];

const svgNS = "http://www.w3.org/2000/svg";
const sky = document.getElementById("sky");
const wheel = document.createElementNS(svgNS, "g");
sky.appendChild(wheel);

function make(tag, attrs, parent) {
  const el = document.createElementNS(svgNS, tag);
  for (const key in attrs) el.setAttribute(key, attrs[key]);
  parent.appendChild(el);
  return el;
}

function middle(values) {
  return (Math.min(...values) + Math.max(...values)) / 2;
}

function drawSky() {
  wheel.innerHTML = "";

  const now = new Date();
  const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const progress = (now.getDate() - 1 + now.getHours() / 24) / days;
  const position = now.getMonth() + 1 + progress - 0.5;

  for (const c of constellations) {
    if (c.month === 0 || c.stars.length === 0) continue;

    // distance from center, in months (wraps around the year)
    const d = ((c.month - position + 6) % 12 + 12) % 12 - 6;
    if (Math.abs(d) > 1.5) continue;

    const x = d * 170;
    const y = 25 + d * d * 10;
    const scale = 0.5 - Math.abs(d) * 0.12;
    const cx = middle(c.stars.map(s => s[0]));
    const cy = middle(c.stars.map(s => s[1]));

    const group = make("g", {
      transform: `translate(${x}, ${y}) scale(${scale}, ${-scale}) translate(${-cx}, ${-cy})`
    }, wheel);

    for (const [a, b] of c.lines) {
      const [x1, y1] = c.stars[a];
      const [x2, y2] = c.stars[b];
      make("line", { x1, y1, x2, y2, stroke: "rgba(255,255,255,0.3)", "stroke-width": 2 }, group);
    }

    for (const [sx, sy] of c.stars) {
      make("circle", { class: "star", cx: sx, cy: sy, r: 4, fill: "#fff" }, group);
    }
  }
}

drawSky();
setInterval(drawSky, 10 * 60 * 1000); // refresh every 10 minutes





// Draw the moons.

const SECUNDA_DAYS = 8;
const MASSER_DAYS = 29.53059;
const moons = make("g", { transform: "translate(0, -40)" }, sky);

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

  const days = (Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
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
