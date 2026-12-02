import * as React from 'react';
import { Surface } from '@progress/kendo-drawing';
import { SURFACE_HEIGHT, SURFACE_WIDTH, drawScene } from './draw-scene';

const App = () => {
    const surfaceRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
        // Create a drawing surface
        const surface = Surface.create(surfaceRef.current as HTMLDivElement);
        drawScene(surface);

        return () => {
            surface.destroy();
        };
    }, []);

    return <div ref={surfaceRef} style={{ width: SURFACE_WIDTH, height: SURFACE_HEIGHT }} />;
};

export default App;
