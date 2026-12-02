import * as React from 'react';

/**
 * Icon set shared by the appearance configurators. All glyphs are authored on a 12x12
 * viewBox to match the border-radius icons in the design and inherit the segmented item's
 * colors from its two CSS
 * custom properties (see configurator.css): `currentColor` (bound to the item's `color`,
 * i.e. `--cfg-segment-icon-color` / `--cfg-segment-selected-icon`) for the glyph's
 * border/stroke, and `--cfg-shape-fill` for its translucent background fill — the two
 * differ independently per state/mode in the Figma "Border Radius/Fill Mode Icons" specs,
 * so a single `currentColor` + fixed opacity can't reproduce them.
 */

const svgProps = {
    width: 12,
    height: 12,
    viewBox: '0 0 12 12',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    focusable: false,
    'aria-hidden': true
} as const;

/** SVG equivalent of the Figma 12px frame with only its top and left borders enabled. */
const roundedCornerPath = (r: number) => `M0 12V${r}A${r} ${r} 0 0 1 ${r} 0H12V12Z`;
const roundedCornerOutline = (r: number) => `M0.5 11.5V${0.5 + r}A${r} ${r} 0 0 1 ${0.5 + r} 0.5H11.5`;

const RoundedShape: React.FC<{ radius: number }> = ({ radius }) => (
    <svg {...svgProps}>
        <path d={roundedCornerPath(radius)} fill="var(--cfg-shape-fill)" />
        <path d={roundedCornerOutline(radius)} stroke="currentColor" />
    </svg>
);

/**
 * `rounded="none"` — an unfilled square with a diagonal strike-through, signalling corners
 * are forced square (Figma "Border Radius Icons", type=Default — the square has no
 * background fill, unlike the small/medium/large/full glyphs, and the strike-through uses
 * a dedicated `--cfg-rounded-none-mark` token rather than the generic error color).
 */
const RoundedNone: React.FC = () => (
    <svg {...svgProps}>
        <rect x="0.5" y="0.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" />
        <path d="M0 12L12 0" stroke="var(--cfg-rounded-none-mark)" />
    </svg>
);

/**
 * Shared "unset" glyph — a flat line with no shape — used whenever a control is left at its
 * literal `default` value, so the demo omits the prop and the component falls back to its own
 * built-in default instead of an explicit value.
 */
const DefaultGlyph: React.FC = () => (
    <svg {...svgProps}>
        <g transform="translate(0.5 4)">
            <path d="M2 2H9" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </g>
    </svg>
);

/** Reusable "unset" glyph element for any preset (`size`, `rounded`, `fillMode`, ...) whose `default` option leaves the prop unset. */
export const defaultIcon = <DefaultGlyph />;

/** Border-radius glyphs keyed by the KendoReact `rounded` value, plus the `default` (unset) option. */
export const roundedIcons = {
    default: defaultIcon,
    none: <RoundedNone />,
    small: <RoundedShape radius={1} />,
    medium: <RoundedShape radius={3} />,
    large: <RoundedShape radius={5} />,
    full: <RoundedShape radius={12} />
};

const FillModeSolid: React.FC = () => (
    <svg {...svgProps}>
        <rect width="12" height="12" rx="2" fill="currentColor" />
    </svg>
);

const FillModeOutline: React.FC = () => (
    <svg {...svgProps}>
        <rect x="0.5" y="0.5" width="11" height="11" rx="1.5" stroke="currentColor" />
    </svg>
);

const FillModeFlat: React.FC = () => (
    <svg {...svgProps}>
        <defs>
            <clipPath id="cfg-fill-mode-flat-clip">
                <rect width="12" height="12" rx="1.5" />
            </clipPath>
        </defs>
        <g clipPath="url(#cfg-fill-mode-flat-clip)">
            {Array.from({ length: 16 }, (_, i) => {
                const row = Math.floor(i / 4);
                const col = i % 4;
                return (
                    <rect
                        key={i}
                        x={col * 3}
                        y={row * 3}
                        width="3"
                        height="3"
                        fill={(row + col) % 2 === 0 ? 'currentColor' : 'var(--cfg-shape-fill)'}
                    />
                );
            })}
        </g>
    </svg>
);

const FillModeLink: React.FC = () => (
    <svg {...svgProps}>
        <rect width="12" height="9" rx="2" fill="var(--cfg-shape-fill)" />
        <rect y="11" width="12" height="1" rx="0.5" fill="currentColor" />
    </svg>
);

const FillModeClear: React.FC = () => (
    <svg {...svgProps}>
        <rect width="12" height="12" rx="2" fill="var(--cfg-shape-fill)" />
        <g transform="translate(3.5 3.5)">
            <path d="M4.5 0.5L0.5 4.5M0.5 0.5L4.5 4.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </g>
    </svg>
);

/** Fill-mode glyphs keyed by the KendoReact `fillMode` value, plus the `default` (unset) option. */
export const fillModeIcons = {
    default: defaultIcon,
    solid: <FillModeSolid />,
    outline: <FillModeOutline />,
    flat: <FillModeFlat />,
    link: <FillModeLink />,
    clear: <FillModeClear />
};
