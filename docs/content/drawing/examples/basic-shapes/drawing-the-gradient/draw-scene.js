import { Group, LinearGradient, GradientStop, Rect, Text, geometry } from '@progress/kendo-drawing';
const { Rect: RectGeometry, Point, Size, transform } = geometry;

export const SURFACE_WIDTH = 310;
export const SURFACE_HEIGHT = 90;

export function drawScene(surface) {
    // A storage-usage bar is a common place businesses use a gradient fill.
    const gradient = new LinearGradient({
        name: 'storage-gradient',
        stops: [new GradientStop(0, '#3b82f6'), new GradientStop(1, '#06b6d4')]
    });
    gradient.start([0, 0]);
    gradient.end([1, 0]);

    const title = new Text('Storage', new Point(0, 2), {
        font: 'bold 14px Arial',
        fill: { color: '#111827' }
    });
    const percent = new Text('72%', new Point(226, 2), {
        font: 'bold 14px Arial',
        fill: { color: '#2563eb' }
    });

    // The track shows the full capacity; the fill on top shows the used portion.
    const track = new Rect(new RectGeometry(new Point(0, 26), new Size(260, 14), 7), {
        fill: { color: '#e5e7eb' },
        stroke: { color: 'none' }
    });
    const fill = new Rect(new RectGeometry(new Point(0, 26), new Size(187, 14), 7), {
        fill: gradient,
        stroke: { color: 'none' }
    });

    const caption = new Text('360 GB of 500 GB used', new Point(0, 50), {
        font: '11px Arial',
        fill: { color: '#6b7280' }
    });

    // Place all the shapes in a group.
    const group = new Group();
    group.append(title, percent, track, fill, caption);

    // Translate the group.
    group.transform(transform().translate(25, 25));

    // Render the group on the surface.
    surface.draw(group);
}
