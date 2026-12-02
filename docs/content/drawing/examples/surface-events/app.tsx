import * as React from 'react';
import { OptionsStore, Surface, SurfaceEvent } from '@progress/kendo-drawing';
import { ACCENT_COLOR, Chart, NEUTRAL_COLOR, SALES, drawScene } from './draw-scene';

const App = () => {
    const surfaceRef = React.useRef<HTMLDivElement | null>(null);
    const chartRef = React.useRef<Chart | null>(null);
    const [announcement, setAnnouncement] = React.useState('Click a bar to see its value');

    // Shared by the surface click handler and the keyboard-accessible buttons below, so both paths update the same highlight/caption.
    const selectBar = React.useCallback((day: string) => {
        const chart = chartRef.current;
        const clicked = chart?.bars.find((bar) => bar.day === day);
        if (!chart || !clicked) {
            return;
        }

        // Highlight the selected bar and reset the rest
        chart.bars.forEach((bar) => {
            const options: OptionsStore = bar.path.options;
            options.set('fill.color', bar === clicked ? ACCENT_COLOR : NEUTRAL_COLOR);
        });

        const text = `${clicked.day}: $${clicked.value}`;
        chart.caption.content(text);
        setAnnouncement(text);
    }, []);

    React.useEffect(() => {
        // Obtain a reference to the native DOM element of the wrapper
        const element = surfaceRef.current as HTMLDivElement;

        // Create a drawing surface
        const surface = Surface.create(element, { width: '340', height: '230' });
        chartRef.current = drawScene(surface);

        // Bind to the click event
        surface.bind('click', (args: SurfaceEvent) => {
            const clicked = chartRef.current?.bars.find((bar) => bar.path === args.element);
            if (clicked) {
                selectBar(clicked.day);
            }
        });

        return () => {
            surface.destroy();
        };
    }, [selectBar]);

    return (
        <div>
            <div ref={surfaceRef} />
            {/* The chart bars are drawing-surface shapes with no native focus, so this button list gives keyboard and screen-reader users the same day/value selection. */}
            <div className="k-sr-only" role="group" aria-label="Weekly sales. Select a day to see its value.">
                {SALES.map((item) => (
                    <button key={item.day} type="button" onClick={() => selectBar(item.day)}>
                        {item.day}: ${item.value}
                    </button>
                ))}
            </div>
            <div aria-live="polite" className="k-sr-only">
                {announcement}
            </div>
        </div>
    );
};

export default App;
