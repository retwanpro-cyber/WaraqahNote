import React, { useId } from 'react';

/* ------------------------------------------------------------------ */
/*  WaraqahNote icon set — hand drawn, 24px grid, rounded strokes.     */
/*  Every icon has a soft accent "tint" shape under the line work.     */
/* ------------------------------------------------------------------ */

type IconProps = { size?: number; className?: string; strokeWidth?: number };

const Tint = ({ d }: { d: string }) => <path d={d} fill="currentColor" stroke="none" opacity={0.16} />;

function make(children: React.ReactNode) {
  return function Icon({ size = 18, className, strokeWidth = 1.8 }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
        focusable="false"
      >
        {children}
      </svg>
    );
  };
}

export const IconPlus = make(<path d="M12 5v14M5 12h14" />);
export const IconSearch = make(<><Tint d="M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z" /><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>);
export const IconPin = make(<><Tint d="M9 3.5h6l-.8 6.2L17 12.5v1H7v-1l2.8-2.8z" /><path d="M9 3.5h6l-.8 6.2L17 12.5v1H7v-1l2.8-2.8z" /><path d="M12 13.5v7" /></>);
export const IconTrash = make(<><Tint d="M6.5 7l1 12.5h9l1-12.5z" /><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 12.5h9l1-12.5M10 11v5M14 11v5" /></>);
export const IconAll = make(<><Tint d="M4 4h6.5v6.5H4z" /><rect x="4" y="4" width="6.5" height="6.5" rx="1.8" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" /></>);
export const IconPersonal = make(<><Tint d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5z" /><circle cx="12" cy="8" r="3.5" /><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5" /></>);
export const IconWork = make(<><Tint d="M3.5 13h17v4.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /><rect x="3.5" y="7.5" width="17" height="12" rx="2.5" /><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 13h17" /></>);
export const IconIdeas = make(<><Tint d="M12 3.5a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2v.1h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.5z" /><path d="M12 3.5a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2v.1h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.5zM9.8 19h4.4M10.5 21h3" /></>);
export const IconProjects = make(<><Tint d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8z" /><path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8zM3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5" /></>);
export const IconImportant = make(<><Tint d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.9 6.9 19.5l1-5.7-4.1-4 5.7-.8z" /><path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.9 6.9 19.5l1-5.7-4.1-4 5.7-.8z" /></>);
export const IconMoon = make(<><Tint d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></>);
export const IconSun = make(<><Tint d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /><circle cx="12" cy="12" r="4" /><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" /></>);
export const IconDownload = make(<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14" />);
export const IconUpload = make(<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 19.5h14" />);
export const IconCheck = make(<path d="M5 12.5l4.5 4.5L19 7.5" />);
export const IconBold = make(<path d="M7 4.5h6a3.5 3.5 0 0 1 0 7H7zM7 11.5h7a3.5 3.5 0 0 1 0 7H7z" />);
export const IconItalic = make(<path d="M10 4.5h8M6 19.5h8M14.5 4.5l-5 15" />);
export const IconHeading = make(<path d="M6 4.5v15M18 4.5v15M6 12h12" />);
export const IconTask = make(<><Tint d="M4 4.5h5v5H4z" /><rect x="4" y="4.5" width="5" height="5" rx="1.3" /><path d="M5.3 7l1.2 1.2L8.2 6M12.5 7h7.5" /><rect x="4" y="14" width="5" height="5" rx="1.3" /><path d="M12.5 16.5H20" /></>);
export const IconList = make(<><path d="M9 6.5h11M9 12h11M9 17.5h11" /><circle cx="4.7" cy="6.5" r="0.6" fill="currentColor" /><circle cx="4.7" cy="12" r="0.6" fill="currentColor" /><circle cx="4.7" cy="17.5" r="0.6" fill="currentColor" /></>);
export const IconEye = make(<><Tint d="M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z" /><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.8" /></>);
export const IconEdit = make(<><Tint d="M5 15.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5z" /><path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5zM14.5 6l3.5 3.5" /></>);
export const IconGlobe = make(<><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.7 5.4 3.7 8.5s-1.2 5.9-3.7 8.5c-2.5-2.6-3.7-5.4-3.7-8.5S9.5 6.1 12 3.5z" /></>);
export const IconClose = make(<path d="M6 6l12 12M18 6L6 18" />);
export const IconLink = make(<path d="M10 14a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1 1M14 10a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1-1" />);
export const IconQuote = make(<path d="M5 6.5h5v5H7.5c0 2 .8 3 2.5 3.5M14 6.5h5v5h-2.5c0 2 .8 3 2.5 3.5" />);
export const IconCode = make(<path d="M8.5 7L4 12l4.5 5M15.5 7l4.5 5-4.5 5" />);
export const IconBackup = make(<><Tint d="M3.5 4.5h17v5h-17z" /><rect x="3.5" y="4.5" width="17" height="5" rx="1.5" /><path d="M5.5 9.5v8a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-8M10 13.5h4" /></>);
export const IconChevron = make(<path d="M6.5 9.5L12 15l5.5-5.5" />);

export const CATEGORY_ICONS: Record<string, (p: IconProps) => React.ReactElement> = {
  all: IconAll,
  personal: IconPersonal,
  work: IconWork,
  ideas: IconIdeas,
  projects: IconProjects,
  important: IconImportant,
};

/* ------------------------------------------------------------------ */
/*  Brand mark (same artwork as the app / Store icon)                  */
/* ------------------------------------------------------------------ */

export function LogoMark({ size = 28 }: { size?: number }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`bg${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34d399" />
          <stop offset="0.55" stopColor="#0d9488" />
          <stop offset="1" stopColor="#115e59" />
        </linearGradient>
        <linearGradient id={`pp${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id={`pn${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fcd34d" />
          <stop offset="1" stopColor="#ea8a08" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="116" fill={`url(#bg${uid})`} />
      <path d="M138 84H318L386 152V404a24 24 0 0 1-24 24H162a24 24 0 0 1-24-24z" fill={`url(#pp${uid})`} />
      <path d="M318 84L386 152H318z" fill="#a7f3d0" />
      <rect x="180" y="204" width="168" height="18" rx="9" fill="#0d9488" />
      <rect x="180" y="250" width="132" height="18" rx="9" fill="#94a3b8" />
      <rect x="180" y="296" width="150" height="18" rx="9" fill="#94a3b8" />
      <rect x="180" y="342" width="84" height="18" rx="9" fill="#94a3b8" />
      <g transform="translate(372 372) rotate(40)">
        <rect x="-24" y="-118" width="48" height="26" rx="8" fill="#fb7185" />
        <rect x="-24" y="-96" width="48" height="12" fill="#cbd5e1" />
        <rect x="-24" y="-84" width="48" height="128" fill={`url(#pn${uid})`} />
        <path d="M-24 44L24 44L0 96z" fill="#fde68a" />
        <path d="M-9 76L9 76L0 96z" fill="#0f172a" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Illustrations (empty states)                                       */
/* ------------------------------------------------------------------ */

const fillVar = (v: string, opacity?: number): React.CSSProperties => ({ fill: `var(${v})`, opacity });
const strokeVar = (v: string, w = 3): React.CSSProperties => ({ stroke: `var(${v})`, strokeWidth: w, fill: 'none', strokeLinecap: 'round' });

export function IllustrationEmpty({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 190" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="120" cy="170" rx="86" ry="10" style={fillVar('--c-line', 0.8)} />
      <circle cx="120" cy="88" r="68" style={fillVar('--c-accent-soft')} />
      {/* back sheet */}
      <g transform="rotate(-9 104 96)">
        <rect x="70" y="40" width="70" height="92" rx="8" style={fillVar('--c-panel2')} />
        <rect x="70" y="40" width="70" height="92" rx="8" style={strokeVar('--c-line', 2)} />
      </g>
      {/* front sheet */}
      <g>
        <path d="M96 34h52l24 24v82a8 8 0 0 1-8 8H96a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8z" style={fillVar('--c-panel')} />
        <path d="M96 34h52l24 24v82a8 8 0 0 1-8 8H96a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8z" style={strokeVar('--c-line', 2)} />
        <path d="M148 34l24 24h-16a8 8 0 0 1-8-8z" style={fillVar('--c-accent', 0.5)} />
        <rect x="102" y="70" width="52" height="7" rx="3.5" style={fillVar('--c-accent')} />
        <rect x="102" y="86" width="44" height="7" rx="3.5" style={fillVar('--c-muted', 0.45)} />
        <rect x="102" y="102" width="56" height="7" rx="3.5" style={fillVar('--c-muted', 0.45)} />
        <rect x="102" y="118" width="30" height="7" rx="3.5" style={fillVar('--c-muted', 0.45)} />
      </g>
      {/* pencil */}
      <g transform="translate(176 128) rotate(40)">
        <rect x="-8" y="-40" width="16" height="9" rx="3" fill="#fb7185" />
        <rect x="-8" y="-32" width="16" height="4" fill="#cbd5e1" />
        <rect x="-8" y="-28" width="16" height="44" fill="#fbbf24" />
        <path d="M-8 16L8 16L0 34z" fill="#fde68a" />
        <path d="M-3 26L3 26L0 34z" fill="#0f172a" />
      </g>
      {/* sparkles */}
      <path d="M52 52l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" style={fillVar('--c-accent')} />
      <path d="M196 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" style={fillVar('--c-warn')} />
      <circle cx="40" cy="116" r="3" style={fillVar('--c-accent', 0.6)} />
      <circle cx="206" cy="96" r="2.5" style={fillVar('--c-accent', 0.6)} />
    </svg>
  );
}

export function IllustrationNoResults({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="134" rx="62" ry="8" style={fillVar('--c-line', 0.8)} />
      <circle cx="100" cy="70" r="54" style={fillVar('--c-accent-soft')} />
      <circle cx="92" cy="64" r="26" style={fillVar('--c-panel')} />
      <circle cx="92" cy="64" r="26" style={strokeVar('--c-accent', 5)} />
      <path d="M111 83l22 22" style={strokeVar('--c-accent', 8)} />
      <path d="M82 58h20M82 68h12" style={strokeVar('--c-muted', 4)} />
      <path d="M40 38l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" style={fillVar('--c-warn')} />
      <circle cx="160" cy="48" r="3" style={fillVar('--c-accent', 0.6)} />
    </svg>
  );
}
