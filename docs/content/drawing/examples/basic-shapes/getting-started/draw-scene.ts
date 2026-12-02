import { Arc, Circle, Image, Surface, Path, Text, Group, geometry } from '@progress/kendo-drawing';
const { Rect, Point, Size, transform } = geometry;

const CARD_WIDTH = 380;
const CARD_HEIGHT = 210;
const PADDING = 30;

export const SURFACE_WIDTH = CARD_WIDTH + PADDING * 2;
export const SURFACE_HEIGHT = CARD_HEIGHT + PADDING * 2;

export function drawScene(surface: Surface) {
    // Draw the card border
    const border = new Path({
        stroke: {
            color: '#e2e4ea',
            width: 1.5
        }
    });
    border.moveTo(0, 0).lineTo(CARD_WIDTH, 0).lineTo(CARD_WIDTH, CARD_HEIGHT).lineTo(0, CARD_HEIGHT).close();

    // Draw a circular icon badge with a small upward-trend arrow built from a path
    const iconBadge = new Circle(new geometry.Circle([56, 50], 20), { fill: { color: '#2563eb' } });
    const iconArrow = new Path({
        stroke: { color: '#ffffff', width: 2.5, lineCap: 'round', lineJoin: 'round' }
    })
        .moveTo(48, 54)
        .lineTo(56, 42)
        .lineTo(64, 54);

    // Draw the metric label, value, and trend text
    const label = new Text('MONTHLY REVENUE', new Point(90, 36), {
        font: '10px Arial',
        fill: { color: '#6b7280' }
    });
    const value = new Text('$48,250', new Point(90, 44), {
        font: 'bold 26px Arial',
        fill: { color: '#111827' }
    });
    const trend = new Text('\u2191 12.4% vs last month', new Point(90, 84), {
        font: '12px Arial',
        fill: { color: '#16a34a' }
    });

    // Draw a revenue trend sparkline by connecting a series of data points
    const sparkline = new Path({
        stroke: { color: '#2563eb', width: 2, lineCap: 'round', lineJoin: 'round' }
    });
    sparkline.moveTo(56, 152).lineTo(112, 160).lineTo(168, 138).lineTo(224, 146).lineTo(280, 118).lineTo(336, 108);

    // Draw a quarterly-goal progress ring: a circle for the track and an arc for the progress
    const ringTrack = new Circle(new geometry.Circle([330, 58], 30), { stroke: { color: '#e5e7eb', width: 6 } });
    const ringProgress = new Arc(
        new geometry.Arc([330, 58], {
            center: new Point(330, 58),
            startAngle: -90,
            endAngle: 183.6,
            radiusX: 30,
            radiusY: 30
        }),
        { stroke: { color: '#2563eb', width: 6, lineCap: 'round' } }
    );
    const ringLabel = new Text('76%', new Point(315, 51), {
        font: 'bold 14px Arial',
        fill: { color: '#111827' }
    });
    const ringCaption = new Text('Quarterly Goal', new Point(296, 96), {
        font: '9px Arial',
        fill: { color: '#6b7280' }
    });

    // Draw the author photo and caption
    const photoRect = new Rect(new Point(30, 168), new Size(28, 28));
    const imageUrl = (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/drawing/diego.jpg';
    const photo = new Image(imageUrl, photoRect);
    const caption = new Text('Prepared by Diego Roel, Finance Team', new Point(68, 178), {
        font: '11px Arial',
        fill: { color: '#6b7280' }
    });

    // Place all the shapes in a group
    const group = new Group();
    group.append(
        border,
        iconBadge,
        iconArrow,
        label,
        value,
        trend,
        sparkline,
        ringTrack,
        ringProgress,
        ringLabel,
        ringCaption,
        photo,
        caption
    );

    // Translate the group
    group.transform(transform().translate(PADDING, PADDING));

    // Render the group on the surface
    surface.draw(group);
}
