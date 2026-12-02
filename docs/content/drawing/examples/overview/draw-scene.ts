import {
    Arc,
    Circle,
    Group,
    GradientStop,
    LinearGradient,
    Path,
    Rect,
    ShapeOptions,
    Surface,
    Text,
    geometry
} from '@progress/kendo-drawing';

import { BoardingPass } from './boarding-passes';

const { transform } = geometry;

const PADDING = 20;
const CARD_WIDTH = 640;
const CARD_HEIGHT = 220;
const HEADER_HEIGHT = 52;
const RADIUS = 14;
const STUB_WIDTH = 172;
const MAIN_WIDTH = CARD_WIDTH - STUB_WIDTH;

const CARD_COLOR = `#ffffff`;
const BORDER_COLOR = `#d7dbe3`;
const DIVIDER_COLOR = `#e4e6ec`;
const MUTED_COLOR = `#8a90a3`;
const INK_COLOR = `#20232b`;

export const SURFACE_WIDTH = CARD_WIDTH + PADDING * 2;
export const SURFACE_HEIGHT = CARD_HEIGHT + PADDING * 2;

// Appends a smooth, multi-crest wave between two x positions along a fixed y baseline.
function appendWave(path: Path, fromX: number, toX: number, baseY: number, crests: number, amplitude: number): Path {
    const step = (toX - fromX) / (crests * 2);
    let cursor = fromX;
    for (let i = 1; i <= crests * 2; i++) {
        const nextX = fromX + step * i;
        const direction = i % 2 === 1 ? -1 : 1;
        const controlX = (cursor + nextX) / 2;
        const controlY = baseY + amplitude * direction;
        path.curveTo([controlX, controlY], [controlX, controlY], [nextX, baseY]);
        cursor = nextX;
    }
    return path;
}

// Traces the header band: rounded top corners flowing into a lively multi-crest wave along the bottom edge, like a flag.
function headerBand(x: number, y: number, width: number, height: number, radius: number, options: ShapeOptions): Path {
    const path = new Path(options)
        .moveTo(x, y + height)
        .lineTo(x, y + radius)
        .arcTo([x + radius, y], radius, radius, false, true)
        .lineTo(x + width - radius, y)
        .arcTo([x + width, y + radius], radius, radius, false, true)
        .lineTo(x + width, y + height);
    return appendWave(path, x + width, x, y + height, 4, 9).close();
}

// Traces a scalloped ring by alternating outer and inner radii, used as a faint guilloché-style security watermark.
function scallopedRing(
    cx: number,
    cy: number,
    radius: number,
    teeth: number,
    waveDepth: number,
    options: ShapeOptions
): Path {
    const path = new Path(options);
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i <= teeth; i++) {
        const outerAngle = i * step;
        const x = cx + Math.cos(outerAngle) * (radius + waveDepth);
        const y = cy + Math.sin(outerAngle) * (radius + waveDepth);
        if (i === 0) {
            path.moveTo(x, y);
        } else {
            const innerAngle = outerAngle - step / 2;
            const controlX = cx + Math.cos(innerAngle) * (radius - waveDepth);
            const controlY = cy + Math.sin(innerAngle) * (radius - waveDepth);
            path.curveTo([controlX, controlY], [controlX, controlY], [x, y]);
        }
    }
    return path.close();
}

// A chevron arrowhead pointing along the given angle (in radians), marking the direction of travel at the tip point.
function arrowHead(x: number, y: number, angle: number, size: number, color: string): Path {
    const spread = Math.PI / 6;
    const notch = size * 0.45;
    const left = [x - size * Math.cos(angle - spread), y - size * Math.sin(angle - spread)];
    const right = [x - size * Math.cos(angle + spread), y - size * Math.sin(angle + spread)];
    const back = [x - notch * Math.cos(angle), y - notch * Math.sin(angle)];
    return new Path({ fill: { color } })
        .moveTo(x, y)
        .lineTo(left[0], left[1])
        .lineTo(back[0], back[1])
        .lineTo(right[0], right[1])
        .close();
}

// A small deterministic PRNG (xorshift32) so the same flight always renders the same barcode pattern.
function createBarcode(seed: string, x: number, y: number, width: number, height: number): Group {
    let state = 0;
    for (let i = 0; i < seed.length; i++) {
        state = (state * 31 + seed.charCodeAt(i)) >>> 0;
    }
    state = state || 1;

    const next = () => {
        state ^= state << 13;
        state >>>= 0;
        state ^= state >>> 17;
        state ^= state << 5;
        state >>>= 0;
        return (state % 1000) / 1000;
    };

    const bars = new Group();
    let cursor = x;
    while (cursor < x + width - 3) {
        const barWidth = 1 + Math.round(next() * 2);
        if (next() > 0.35) {
            bars.append(
                new Rect(new geometry.Rect([cursor, y], [barWidth, height]), {
                    fill: { color: INK_COLOR }
                })
            );
        }
        cursor += barWidth + 1;
    }

    return bars;
}

function label(content: string, x: number, y: number, size: number, color: string, bold = false): Text {
    return new Text(content, [x, y], {
        font: `${bold ? `bold ` : ``}${size}px Arial, sans-serif`,
        fill: { color }
    });
}

// Renders a personalized digital boarding pass for the given flight and draws it on the surface.
export function drawScene(surface: Surface, pass: BoardingPass): Group {
    const scene = new Group();

    const card = new Group();
    card.transform(transform().translate(PADDING, PADDING));

    // Card base.
    card.append(
        new Rect(new geometry.Rect([0, 0], [CARD_WIDTH, CARD_HEIGHT], RADIUS), {
            fill: { color: CARD_COLOR },
            stroke: { color: BORDER_COLOR, width: 1 }
        })
    );

    // Faint security-pattern watermark behind the printed details.
    const watermarkOptions: ShapeOptions = { stroke: { color: pass.accentStart, width: 1, opacity: 0.08 } };
    card.append(scallopedRing(170, 150, 58, 40, 4, watermarkOptions));
    card.append(scallopedRing(170, 150, 40, 28, 3, watermarkOptions));

    // Header band, filled with the airline brand gradient.
    const headerGradient = new LinearGradient({
        stops: [new GradientStop(0, pass.accentStart), new GradientStop(1, pass.accentEnd)]
    });
    headerGradient.start([0, 0]);
    headerGradient.end([1, 1]);
    card.append(headerBand(0, 0, CARD_WIDTH, HEADER_HEIGHT, RADIUS, { fill: headerGradient }));
    card.append(label(pass.airline, 24, 17, 15, `#ffffff`, true));
    card.append(label(pass.flightNumber, CARD_WIDTH - 90, 20, 12, `#ffffff`, true));

    // Perforated seam that separates the main stub from the tear-off stub.
    card.append(
        new Path({ stroke: { color: `#c9cdd9`, width: 1, dashType: `dash` } })
            .moveTo(MAIN_WIDTH, HEADER_HEIGHT)
            .lineTo(MAIN_WIDTH, CARD_HEIGHT)
    );
    card.append(new Circle(new geometry.Circle([MAIN_WIDTH, HEADER_HEIGHT], 4), { fill: { color: CARD_COLOR } }));
    card.append(new Circle(new geometry.Circle([MAIN_WIDTH, CARD_HEIGHT], 4), { fill: { color: CARD_COLOR } }));

    // Main stub: passenger details, route, and flight particulars.
    card.append(label(`PASSENGER`, 24, 66, 10, MUTED_COLOR));
    card.append(label(pass.passenger, 24, 78, 17, INK_COLOR, true));

    card.append(label(pass.fareClass, MAIN_WIDTH - 96, 74, 10, pass.accentStart, true));

    card.append(new Path({ stroke: { color: DIVIDER_COLOR, width: 1 } }).moveTo(24, 104).lineTo(CARD_WIDTH - 24, 104));

    const depPoint: [number, number] = [100, 106];
    const arrPoint: [number, number] = [320, 106];
    const arrControl: [number, number] = [arrPoint[0] - 70, 72];
    const arrAngle = Math.atan2(arrPoint[1] - arrControl[1], arrPoint[0] - arrControl[0]);
    card.append(label(pass.fromCode, 24, 112, 24, INK_COLOR, true));
    card.append(label(pass.fromCity, 24, 140, 11, MUTED_COLOR));
    card.append(label(pass.toCode, 340, 112, 24, INK_COLOR, true));
    card.append(label(pass.toCity, 340, 140, 11, MUTED_COLOR));

    card.append(
        new Path({ stroke: { color: `#c7cbd6`, width: 1.75, dashType: `dash`, lineCap: `round` } })
            .moveTo(depPoint[0], depPoint[1])
            .curveTo([depPoint[0] + 70, 72], arrControl, [arrPoint[0], arrPoint[1]])
    );
    const routeRingCenter = new geometry.Point(depPoint[0], depPoint[1]);
    card.append(
        new Arc(
            new geometry.Arc(depPoint, {
                center: routeRingCenter,
                startAngle: 0,
                endAngle: 360,
                radiusX: 9,
                radiusY: 9
            }),
            {
                stroke: { color: pass.accentStart, width: 1, dashType: `dot`, opacity: 0.6 }
            }
        )
    );
    card.append(new Circle(new geometry.Circle(depPoint, 3), { fill: { color: pass.accentStart } }));
    card.append(arrowHead(arrPoint[0], arrPoint[1], arrAngle, 10, pass.accentStart));

    card.append(new Path({ stroke: { color: DIVIDER_COLOR, width: 1 } }).moveTo(24, 160).lineTo(CARD_WIDTH - 24, 160));

    const columns: [string, string][] = [
        [`GATE`, pass.gate],
        [`SEAT`, pass.seat],
        [`BOARDING`, pass.boardingTime],
        [`DATE`, pass.date]
    ];
    columns.forEach(([caption, value], index) => {
        const x = 24 + index * 105;
        card.append(label(caption, x, 172, 10, MUTED_COLOR));
        card.append(label(value, x, 184, 15, INK_COLOR, true));
    });

    // Tear-off stub: repeats the seat and adds a scannable barcode.
    const stubX = MAIN_WIDTH + 24;
    card.append(label(`BOARDING PASS`, stubX, 66, 9, MUTED_COLOR));
    card.append(new Path({ stroke: { color: DIVIDER_COLOR, width: 1 } }).moveTo(stubX, 82).lineTo(CARD_WIDTH - 24, 82));

    card.append(label(`SEAT`, stubX, 90, 10, MUTED_COLOR));
    card.append(label(pass.seat, stubX, 108, 28, INK_COLOR, true));

    card.append(label(`CLASS`, stubX, 144, 10, MUTED_COLOR));
    card.append(label(pass.fareClass, stubX, 162, 13, pass.accentStart, true));

    card.append(createBarcode(pass.flightNumber + pass.seat, stubX, 188, CARD_WIDTH - 24 - stubX, 18));
    card.append(label(pass.flightNumber, stubX, 208, 9, MUTED_COLOR));

    scene.append(card);

    surface.draw(scene);

    return scene;
}
