import type { SVGProps } from "react";

/**
 * A small instrument-inspired icon set drawn for this site.
 * 24px grid, 1.25px stroke, square caps, no fills except where a mark needs one.
 */
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 18, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRight(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M6.5 17.5 17 7" />
      <path d="M9.5 7H17v7.5" />
    </Base>
  );
}

export function ArrowRight(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3.5 12h16" />
      <path d="m14 6.5 5.5 5.5-5.5 5.5" />
    </Base>
  );
}

export function ArrowLeft(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M20.5 12h-16" />
      <path d="M10 6.5 4.5 12l5.5 5.5" />
    </Base>
  );
}

export function ArrowDown(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 3.5v16" />
      <path d="m6.5 14 5.5 5.5 5.5-5.5" />
    </Base>
  );
}

/** Eyepiece graticule: ring, crosshair with a gap at the centre */
export function Reticle(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none" />
    </Base>
  );
}

/** Microscope objective: barrel narrowing to the lens */
export function Objective(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M8 3.5h8v5H8z" />
      <path d="M8.5 8.5h7l-1.5 8h-4z" />
      <path d="M10.5 16.5h3v3h-3z" />
      <path d="M8 6h8" />
    </Base>
  );
}

/** Glass slide with a label end */
export function Slide(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M2.5 8h19v8h-19z" />
      <path d="M8 8v8" />
      <circle cx="14.75" cy="12" r="1.75" />
    </Base>
  );
}

export function Mail(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3 5.5h18v13H3z" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </Base>
  );
}

/** A one-page document with a folded corner: the résumé */
export function Document(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M5.5 2.5h9l4 4v15h-13z" />
      <path d="M14.5 2.5v4h4" />
      <path d="M8.5 11h7M8.5 14h7M8.5 17h4.5" />
    </Base>
  );
}

export function Download(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 3.5v11" />
      <path d="m7.5 10 4.5 4.5 4.5-4.5" />
      <path d="M4 15.5v4h16v-4" />
    </Base>
  );
}

export function Copy(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M8.5 8.5h11v11h-11z" />
      <path d="M15.5 8.5v-4h-11v11h4" />
    </Base>
  );
}

export function Check(p: IconProps) {
  return (
    <Base {...p}>
      <path d="m4.5 12.5 5 5 10-11" />
    </Base>
  );
}

export function Close(p: IconProps) {
  return (
    <Base {...p}>
      <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />
    </Base>
  );
}

export function Menu(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3.5 9h17M3.5 15h17" />
    </Base>
  );
}

export function Prompt(p: IconProps) {
  return (
    <Base {...p}>
      <path d="m4.5 7 5 5-5 5" />
      <path d="M12 17.5h7.5" />
    </Base>
  );
}

export function Search(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5.5 5.5" />
    </Base>
  );
}

/**
 * Illuminator dial: the microscope's lamp. The lit half rotates
 * with the theme, so the switch reads as a physical control.
 */
export function Illuminator({ lit, ...p }: IconProps & { lit: boolean }) {
  return (
    <Base {...p}>
      <circle cx="12" cy="12" r="8" />
      <g
        style={{
          transformOrigin: "12px 12px",
          transform: `rotate(${lit ? 0 : 180}deg)`,
          transition: "transform 700ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <path d="M12 6.5a5.5 5.5 0 0 1 0 11z" fill="currentColor" stroke="none" />
        <path d="M12 6.5a5.5 5.5 0 0 0 0 11" />
      </g>
      <path d="M12 1.5v1.5M12 21v1.5M1.5 12H3M21 12h1.5" />
    </Base>
  );
}

export function GitHubMark({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export function LinkedInMark({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
