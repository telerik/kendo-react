import { Group, Path, Surface, Text, geometry } from '@progress/kendo-drawing';
const { Rect } = geometry;

export type SectionStatus = 'available' | 'limited' | 'sold-out';

export interface VenueSection {
    id: string;
    label: string;
    shortLabel: string;
    price: number;
    capacity: number;
    sold: number;
}

export interface SectionColors {
    available: string;
    limited: string;
    soldOut: string;
    onAvailable: string;
    onLimited: string;
}

export interface Zone {
    path: Path;
    label: Text;
    section: VenueSection;
}

export const SURFACE_WIDTH = 380;
export const SURFACE_HEIGHT = 240;

export const VENUE_SECTIONS: VenueSection[] = [
    { id: 'left-orchestra', label: 'Left Orchestra', shortLabel: 'LEFT', price: 125, capacity: 80, sold: 80 },
    { id: 'center-orchestra', label: 'Center Orchestra', shortLabel: 'CENTER', price: 150, capacity: 120, sold: 108 },
    { id: 'right-orchestra', label: 'Right Orchestra', shortLabel: 'RIGHT', price: 125, capacity: 80, sold: 45 },
    { id: 'balcony', label: 'Balcony', shortLabel: 'BALCONY', price: 85, capacity: 200, sold: 60 }
];

// A section is limited once it crosses 75% sold, and sold out once fully booked.
export function sectionStatus(section: VenueSection): SectionStatus {
    const soldRatio = section.sold / section.capacity;
    if (soldRatio >= 1) {
        return 'sold-out';
    }

    return soldRatio >= 0.75 ? 'limited' : 'available';
}

function statusFill(status: SectionStatus, colors: SectionColors): string {
    return status === 'available' ? colors.available : status === 'limited' ? colors.limited : colors.soldOut;
}

// Sold-out sections use a dark label on a light fill; available/limited sections use the theme's own on-color so the label always meets contrast requirements.
function labelFill(status: SectionStatus, colors: SectionColors): string {
    return status === 'available' ? colors.onAvailable : status === 'limited' ? colors.onLimited : '#3d3d3d';
}

function addZone(
    group: Group,
    zones: Zone[],
    section: VenueSection,
    points: [number, number][],
    labelPosition: [number, number],
    colors: SectionColors
): void {
    const status = sectionStatus(section);

    const path = new Path({
        fill: { color: statusFill(status, colors), opacity: status === 'sold-out' ? 0.6 : 0.9 },
        stroke: { color: '#ffffff', width: 2 },
        cursor: 'pointer',
        name: section.id
    });
    points.forEach(([x, y], index) => (index === 0 ? path.moveTo(x, y) : path.lineTo(x, y)));
    path.close();
    group.append(path);

    // The label is drawn on top of the path, so it can be the shape the pointer actually hits.
    const label = new Text(section.shortLabel, labelPosition, {
        font: 'bold 12px Arial, sans-serif',
        fill: { color: labelFill(status, colors) }
    });
    group.append(label);

    zones.push({ path, label, section });
}

// Renders the seating map and returns each interactive zone paired with its section data.
export function drawScene(surface: Surface, colors: SectionColors): Zone[] {
    const group = new Group();
    const zones: Zone[] = [];

    group.append(
        Path.fromRect(new Rect([90, 10], [200, 34]), {
            fill: { color: '#3d4451' },
            stroke: { color: 'none' }
        })
    );
    group.append(
        new Text('STAGE', [168, 21], {
            font: 'bold 12px Arial, sans-serif',
            fill: { color: '#ffffff' }
        })
    );

    addZone(
        group,
        zones,
        VENUE_SECTIONS[0],
        [
            [10, 60],
            [95, 60],
            [95, 170],
            [10, 185]
        ],
        [28, 115],
        colors
    );
    addZone(
        group,
        zones,
        VENUE_SECTIONS[1],
        [
            [100, 60],
            [280, 60],
            [280, 170],
            [100, 170]
        ],
        [155, 110],
        colors
    );
    addZone(
        group,
        zones,
        VENUE_SECTIONS[2],
        [
            [370, 60],
            [285, 60],
            [285, 170],
            [370, 185]
        ],
        [312, 115],
        colors
    );
    addZone(
        group,
        zones,
        VENUE_SECTIONS[3],
        [
            [10, 190],
            [370, 190],
            [370, 230],
            [10, 230]
        ],
        [153, 203],
        colors
    );

    surface.draw(group);

    return zones;
}
