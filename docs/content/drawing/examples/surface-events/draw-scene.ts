import { Path, Surface, Group, Text, geometry } from '@progress/kendo-drawing';
const { Rect, transform } = geometry;

export interface Bar {
    path: Path;
    day: string;
    value: number;
}

export interface Chart {
    bars: Bar[];
    caption: Text;
}

export const SALES = [
    { day: 'Mon', value: 320 },
    { day: 'Tue', value: 480 },
    { day: 'Wed', value: 260 },
    { day: 'Thu', value: 610 },
    { day: 'Fri', value: 430 }
];

const BAR_WIDTH = 40;
const BAR_GAP = 16;
const MAX_BAR_HEIGHT = 130;
const CHART_BASELINE = 154;

export const NEUTRAL_COLOR = '#c7d2e0';
export const ACCENT_COLOR = '#2563eb';

// Draws a clickable weekly-sales bar chart and returns the parts the click handler needs to update.
export function drawScene(surface: Surface): Chart {
    const maxValue = Math.max(...SALES.map((item) => item.value));
    const group = new Group();

    const caption = new Text('Click a bar to see its value', [0, 0], {
        font: '13px Arial',
        fill: { color: '#6b7280' }
    });
    group.append(caption);

    const bars: Bar[] = SALES.map((item, index) => {
        const barHeight = (item.value / maxValue) * MAX_BAR_HEIGHT;
        const x = index * (BAR_WIDTH + BAR_GAP);

        // Draw the bar as a rounded rectangle
        const barRect = new Rect([x, CHART_BASELINE - barHeight], [BAR_WIDTH, barHeight], 4);
        const path = Path.fromRect(barRect, {
            fill: { color: NEUTRAL_COLOR },
            stroke: { color: 'none' },
            cursor: 'pointer'
        });

        const label = new Text(item.day, [x + BAR_WIDTH / 2 - 10, CHART_BASELINE + 8], {
            font: '11px Arial',
            fill: { color: '#6b7280' }
        });

        group.append(path, label);

        return { path, day: item.day, value: item.value };
    });

    // Translate the group
    group.transform(transform().translate(30, 20));

    // Render the group on the surface
    surface.draw(group);

    return { bars, caption };
}
