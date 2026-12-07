import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Anvitha I K, full-stack developer in Kannur, Kerala";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const gloock = await readFile(
  join(process.cwd(), "node_modules/@fontsource/gloock/files/gloock-latin-400-normal.woff"),
);

/** Rain rings on the pool, as in the hero. */
const rings = [
  { x: 980, y: 120, r: [18, 44, 74, 108] },
  { x: 180, y: 470, r: [14, 36, 62] },
  { x: 760, y: 520, r: [10, 26] },
];

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(180deg, #13201a 0%, #0e1712 60%, #0a120d 100%)",
          color: "#efe8da",
          position: "relative",
        }}
      >
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          {rings.flatMap((g) =>
            g.r.map((r, i) => (
              <ellipse
                key={`${g.x}-${r}`}
                cx={g.x}
                cy={g.y}
                rx={r}
                ry={r * 0.32}
                fill="none"
                stroke="#efe8da"
                strokeOpacity={0.22 - i * 0.045}
                strokeWidth={1.5}
              />
            )),
          )}
        </svg>
        <div style={{ display: "flex", padding: "56px 72px 0", fontSize: 26, color: "#c9c6b6" }}>
          Anvitha I K, full-stack developer in Kannur, Kerala
        </div>
        <div
          style={{
            display: "flex",
            padding: "0 64px",
            fontFamily: "Gloock",
            fontSize: 250,
            lineHeight: 1,
            letterSpacing: "-0.03em",
          }}
        >
          Anvitha
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#a63f25",
            padding: "26px 72px",
            fontSize: 28,
          }}
        >
          <span>Open to full-time roles</span>
          <span style={{ color: "#f5e3d6" }}>anvithaik.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Gloock", data: gloock, style: "normal", weight: 400 }],
    },
  );
}
