// Prints the /resume page to public/Anvitha_IK_Resume.pdf with headless Chrome or Edge.
// Usage: start the site (npm run dev or npm start), then: npm run resume:pdf [-- http://localhost:3000]
import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

const base = process.argv[2] || "http://localhost:3000";
const out = resolve("public/Anvitha_IK_Resume.pdf");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser.");
  process.exit(1);
}

execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=8000",
    `--print-to-pdf=${out}`,
    `${base}/resume`,
  ],
  { stdio: "inherit" },
);

console.log(`Wrote ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
