// The five wandering planets. Load this after planetarium.js.

// Orbits as of January 2000:
// start = mean longitude, rate = degrees per day, size = distance from the Sun,
// ecc = how oval the orbit is, peri = direction of its closest point to the Sun
const EARTH = { start: 100.464, rate: 0.985647, size: 1.0, ecc: 0.0167, peri: 102.94 };

const planets = [
  { name: "Kynareth", rail: "upper", color: "#a9d6e5", start: 252.251, rate: 4.092339, size: 0.3871, ecc: 0.2056, peri: 77.46 },  // Mercury
  { name: "Dibella",  rail: "upper", color: "#d59ad5", start: 181.980, rate: 1.602130, size: 0.7233, ecc: 0.0068, peri: 131.56 }, // Venus
  { name: "Zenithar", rail: "lower", color: "#b87948", start: 355.453, rate: 0.524033, size: 1.5237, ecc: 0.0934, peri: 336.06 }, // Mars
  { name: "Stendarr", rail: "lower", color: "#f3ead2", start: 34.397,  rate: 0.083085, size: 5.2026, ecc: 0.0484, peri: 14.73 },  // Jupiter
  { name: "Mara",     rail: "lower", color: "#d98c8c", start: 49.954,  rate: 0.033444, size: 9.5549, ecc: 0.0542, peri: 92.60 }   // Saturn
];

const RADIANS = Math.PI / 180;

// Where a planet is around the Sun, d days after January 1, 2000
function orbit(p, d) {
  const mean = (p.start + p.rate * d) * RADIANS;
  const fromPeri = mean - p.peri * RADIANS;
  const angle = mean + 2 * p.ecc * Math.sin(fromPeri);
  const distance = p.size * (1 - p.ecc * Math.cos(fromPeri));
  return { x: distance * Math.cos(angle), y: distance * Math.sin(angle) };
}

const planetLayer = make("g", {}, inside);

function drawPlanets() {
  planetLayer.innerHTML = "";

  const now = (typeof TEST_DATE !== "undefined" && TEST_DATE) || new Date();
  const d = (now.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
  const earth = orbit(EARTH, d);
  const sunAngle = Math.atan2(-earth.y, -earth.x) / RADIANS;

  for (const p of planets) {
    const pos = orbit(p, d);
    // the planet's direction as seen from Earth, measured from the Sun (-180 to 180)
    const angle = Math.atan2(pos.y - earth.y, pos.x - earth.x) / RADIANS;
    const fromSun = ((angle - sunAngle + 900) % 360) - 180;

    const x = fromSun / 180 * 230;
    const u = (x / 300) ** 2;
    const y = p.rail === "upper" ? -58 + 52 * u : 42 - 36 * u; // sit on the rail

    const dot = make("circle", { class: "planet", cx: x, cy: y, r: 3.5, fill: p.color }, planetLayer);
    make("title", {}, dot).textContent = p.name; // name shows on mouse-over
  }
}

drawPlanets();
setInterval(drawPlanets, 10 * 60 * 1000);
