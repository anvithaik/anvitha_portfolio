// Renders the Work Buddy cover placeholder: a wireframe schematic of the
// app's home page, drawn with the real copy, clearly marked as a placeholder.
// Replace public/images/projects/work-buddy-cover.webp with a real screenshot.
import sharp from "sharp";

const W = 1600;
const H = 1000;
const bone = "#ede8de";
const line = "#3b362d";
const muted = "#7d776c";
const brass = "#b8955a";

const cats = [
  "Electrician",
  "Plumber",
  "Carpenter",
  "Painter",
  "Mechanic",
  "AC Technician",
  "Cleaning Professional",
  "Appliance Repair",
];

const catTiles = cats
  .map((c, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 120 + col * 345;
    const y = 640 + row * 120;
    return `
      <rect x="${x}" y="${y}" width="325" height="100" rx="4" fill="none" stroke="${line}"/>
      <circle cx="${x + 40}" cy="${y + 50}" r="16" fill="none" stroke="${muted}"/>
      <text x="${x + 72}" y="${y + 56}" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="${bone}">${c}</text>`;
  })
  .join("");

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="100%" height="100%" fill="#15130f"/>
  <!-- browser chrome -->
  <rect x="40" y="40" width="${W - 80}" height="${H - 80}" rx="6" fill="#0c0b09" stroke="${line}"/>
  <line x1="40" y1="92" x2="${W - 40}" y2="92" stroke="${line}"/>
  <circle cx="72" cy="66" r="6" fill="none" stroke="${muted}"/>
  <circle cx="94" cy="66" r="6" fill="none" stroke="${muted}"/>
  <circle cx="116" cy="66" r="6" fill="none" stroke="${muted}"/>
  <!-- navbar -->
  <text x="120" y="150" font-family="Georgia, serif" font-size="30" fill="${bone}">Work Buddy</text>
  ${["Find workers", "Services", "മലയാളം", "Log in"]
    .map((t, i) => `<text x="${W - 600 + i * 125}" y="148" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="${muted}">${t}</text>`)
    .join("")}
  <line x1="120" y1="180" x2="${W - 120}" y2="180" stroke="${line}"/>
  <!-- hero -->
  <text x="120" y="250" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="${brass}">Kerala's local service network</text>
  <text x="120" y="330" font-family="Georgia, serif" font-size="66" fill="${bone}">Find trusted skilled workers near you</text>
  <text x="120" y="385" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="${muted}">Electricians, plumbers, carpenters, AC technicians and more, verified professionals from your own district.</text>
  <!-- search -->
  <rect x="120" y="430" width="1000" height="72" rx="36" fill="none" stroke="${line}"/>
  <text x="160" y="474" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="${muted}">What service do you need?</text>
  <line x1="640" y1="448" x2="640" y2="484" stroke="${line}"/>
  <text x="670" y="474" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="${muted}">District</text>
  <rect x="1140" y="430" width="200" height="72" rx="36" fill="${bone}"/>
  <text x="1240" y="474" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#0c0b09">Search</text>
  <text x="120" y="560" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="${muted}">Admin-verified profiles   ·   All 14 districts of Kerala   ·   Search in Malayalam</text>
  <!-- categories -->
  <text x="120" y="615" font-family="Georgia, serif" font-size="26" fill="${bone}">Service categories</text>
  ${catTiles}
  <!-- placeholder mark -->
  <rect x="${W - 470}" y="${H - 120}" width="390" height="44" rx="22" fill="#0c0b09" stroke="${brass}"/>
  <text x="${W - 275}" y="${H - 91}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="17" fill="${brass}">Wireframe placeholder, not a screenshot</text>
</svg>`;

await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile("public/images/projects/work-buddy-cover.webp");
console.log("Wrote public/images/projects/work-buddy-cover.webp");
