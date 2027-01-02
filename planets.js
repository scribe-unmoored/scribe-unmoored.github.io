// The five wandering planets. Load this after planetarium.js.

const SERPENT = { name: "The Serpent", text: "The Serpent is elusive and treacherous. The Three Guardians, the Warrior, the Mage, and the Thief, guard their charges against it." };
// Write each tooltip description between the quotes after "text:".

// Orbits as of January 2000:
// start = mean longitude, rate = degrees per day, size = distance from the Sun,
// ecc = how oval the orbit is, peri = direction of its closest point to the Sun
const EARTH = { start: 100.464, rate: 0.985647, size: 1.0, ecc: 0.0167, peri: 102.94 };

const planets = [
  { name: "Kynareth", text: "Goddess of Nature, Winds, and Sea. Of all Aedra, she is the swiftest.", rail: "upper", color: "#a9d6e5", start: 252.251, rate: 4.092339, size: 0.3871, ecc: 0.2056, peri: 77.46 },  // Mercury
  { name: "Dibella",  text: "Goddess of Beauty, Affection, and Art. She is the brightest light in the sky, aside from Magnus and the moons.", rail: "upper", color: "#d59ad5", start: 181.980, rate: 1.602130, size: 0.7233, ecc: 0.0068, peri: 131.56 }, // Venus
  { name: "Zenithar", text: "God of Labor, Wealth, and Commerce. His star is golden.", rail: "lower", color: "#b87948", start: 355.453, rate: 0.524033, size: 1.5237, ecc: 0.0934, peri: 336.06 }, // Mars
  { name: "Stendarr", text: "God of Mercy, Charity, Luck, and Justice. He is slow and patient as he crosses the night sky.", rail: "lower", color: "#f3ead2", start: 34.397,  rate: 0.083085, size: 5.2026, ecc: 0.0484, peri: 14.73 },  // Jupiter
  { name: "Mara",     text: "Goddess of Love, Family, and Agriculture. Her star is the slowest and most enduring of the Eight.", rail: "lower", color: "#d98c8c", start: 49.954,  rate: 0.033444, size: 9.5549, ecc: 0.0542, peri: 92.60 }   // Saturn
];

// Special single stars. Each color must match its star in planetarium.js.
const EYES = [
  { name: "Arkay", text: "God of the Cycles of Life and Death, and the seasons. He is the eye of the Thief constellation, whose charges are the Lover, the Shadow, and the Tower.", color: "#9a7bb0" }, // the Thief
  { name: "Akatosh", text: "God of Time. He is the Dragon; the eye of the Warrior constellation, whose charges are the Lady, the Steed, and the Lord.", color: "#e0a83a" }, // the Warrior
  { name: "Julianos", text: "God of Wisdom and Logic. He is the eye of the Mage constellation, whose charges are the Apprentice, the Atronach, and the Ritual. ", color: "#7d8fe0" }, // the Mage
  { name: "Azura's Star", text: "Azura's Star is visible low in the sky at Dawn and Dusk, and only when it is the Steed's season.", color: "#8fc7ff" }, // below the Steed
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

// the tooltips are ordinary HTML, laid over the viewport
const tipLayer = document.createElement("div");
sky.parentElement.appendChild(tipLayer);

function hideTips() {
  for (const tip of tipLayer.children) tip.classList.remove("show");
}
// tapping anywhere else closes an open tooltip on phones
document.addEventListener("pointerdown", e => {
  if (!e.target.closest(".planet-mark")) hideTips();
});

function drawPlanets() {
  planetLayer.innerHTML = "";
  tipLayer.innerHTML = "";

  const now = (typeof TEST_DATE !== "undefined" && TEST_DATE) || new Date();
  const d = (now.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
  const earth = orbit(EARTH, d);
  const sunAngle = Math.atan2(-earth.y, -earth.x) / RADIANS;

  for (const p of planets) {
    const pos = orbit(p, d);
    // the planet's direction as seen from Earth, measured from the Sun (-180 to 180)
    const angle = Math.atan2(pos.y - earth.y, pos.x - earth.x) / RADIANS;
    const fromSun = ((angle - sunAngle + 900) % 360) - 180;

    // the lower rail leaves the lens sooner, so its planets use a narrower span
    const x = fromSun / 180 * (p.rail === "upper" ? 230 : 165);
    const u = (x / 300) ** 2;
    const y = p.rail === "upper" ? -58 + 52 * u : 42 + 12 * u; // sit on the rail

    // the dot, with a larger invisible target around it
    const mark = make("g", { class: "planet-mark" }, planetLayer);
    make("circle", { cx: x, cy: y, r: 11, fill: "transparent" }, mark);
    make("circle", { class: "planet", cx: x, cy: y, r: 3.5, fill: p.color }, mark);

    // turn viewBox coordinates (-305 -80 610 160) into percentages of the viewport
    addTip(p, mark, (x + 305) / 610 * 100, (y + 80) / 160 * 100);
  }

  EYES.forEach(drawEyeTip);
  drawSerpentTip();
}

// a tooltip that opens just below a point, given in percentages of the viewport
function addTip(p, mark, left, top) {
  const tip = document.createElement("div");
  tip.className = "planet-tip";
  tip.style.left = `clamp(90px, ${left}%, calc(100% - 90px))`;
  tip.style.top = `calc(${top}% + 14px)`;

  const heading = document.createElement("h2");
  heading.textContent = p.name;
  tip.appendChild(heading);
  if (p.text) {
    const words = document.createElement("p");
    words.textContent = p.text;
    tip.appendChild(words);
  }
  tipLayer.appendChild(tip);

  mark.addEventListener("pointerenter", () => { hideTips(); tip.classList.add("show"); });
  mark.addEventListener("pointerleave", e => {
    if (e.pointerType === "mouse") tip.classList.remove("show");
  });
  return tip;
}

// the whole Serpent is one hover target, on the days it appears
let serpentTip;
function drawSerpentTip() {
  serpentTip?.remove();
  const group = serpent.querySelector("g");
  if (!group) return; // not in the sky today

  group.querySelector(".planet-mark")?.remove();
  const box = group.getBBox();
  const target = make("rect", {
    class: "planet-mark", x: box.x - 8, y: box.y - 8,
    width: box.width + 16, height: box.height + 16, fill: "transparent"
  }, group);

  const area = target.getBoundingClientRect();
  const frame = sky.parentElement.getBoundingClientRect();
  serpentTip = addTip(SERPENT, target,
    (area.x + area.width / 2 - frame.x) / frame.width * 100,
    (area.y + area.height / 2 - frame.y) / frame.height * 100);
}

// find a planet's star, wherever its constellation is right now (if it is in view)
function drawEyeTip(planet) {
  const eye = sky.querySelector(`circle[fill="${planet.color}"]`);
  if (!eye) return;

  // a larger invisible target around the star, redrawn each time
  eye.parentNode.querySelector(":scope > .planet-mark")?.remove(); // clear the old one
  const target = make("circle", {
    class: "planet-mark", cx: eye.getAttribute("cx"), cy: eye.getAttribute("cy"),
    r: 22, fill: "transparent"
  }, eye.parentNode);

  const star = eye.getBoundingClientRect();
  const frame = sky.parentElement.getBoundingClientRect();
  addTip(planet, target,
    (star.x + star.width / 2 - frame.x) / frame.width * 100,
    (star.y + star.height / 2 - frame.y) / frame.height * 100);
}

// same look as the timeline tooltips
const planetStyle = document.createElement("style");
planetStyle.textContent = `
  .planet-tip {
    position: absolute;
    transform: translateX(-50%);
    width: 180px;
    box-sizing: border-box;
    padding: 16px 20px;
    background: #151515;
    border: 1px solid #3a3323;
    z-index: 10;
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease, visibility 0.2s ease;
  }
  .planet-tip.show { opacity: 1; visibility: visible; }
  .planet-tip h2 {
    color: #c5a35a;
    font-family: "Cinzel", serif;
    font-size: 0.85rem;
    letter-spacing: 0.1em;
    margin: 0;
  }
  .planet-tip p {
    color: #9a9488;
    font-size: 0.8rem;
    line-height: 1.5;
    margin: 8px 0 0;
  }
`;
document.head.appendChild(planetStyle);

drawPlanets();
setInterval(drawPlanets, 10 * 60 * 1000);
setInterval(drawSerpentTip, 60 * 1000); // keeps up with the Serpent
