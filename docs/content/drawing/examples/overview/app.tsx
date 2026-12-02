import * as React from 'react';
import { Group, Surface, exportImage } from '@progress/kendo-drawing';
import { saveAs } from '@progress/kendo-file-saver';
import { Button } from '@progress/kendo-react-buttons';

import { SURFACE_HEIGHT, SURFACE_WIDTH, drawScene } from './draw-scene';
import { BOARDING_PASSES } from './boarding-passes';

import './styles.css';

const App = () => {
    const surfaceRef = React.useRef<HTMLDivElement | null>(null);
    const surface = React.useRef<Surface | null>(null);
    const scene = React.useRef<Group | null>(null);
    const [passIndex, setPassIndex] = React.useState(0);

    const pass = BOARDING_PASSES[passIndex];
    const ariaLabel = `Boarding pass for ${pass.passenger}, ${pass.airline} flight ${pass.flightNumber} from ${pass.fromCity} to ${pass.toCity}, seat ${pass.seat}, gate ${pass.gate}, boarding at ${pass.boardingTime}`;

    const render = (index: number) => {
        if (!surface.current) {
            return;
        }
        surface.current.clear();
        scene.current = drawScene(surface.current, BOARDING_PASSES[index]);
    };

    React.useEffect(() => {
        surface.current = Surface.create(surfaceRef.current as HTMLDivElement);
        render(passIndex);

        return () => {
            surface.current?.destroy();
        };
    }, []);

    const onGenerate = () => {
        const nextIndex = (passIndex + 1) % BOARDING_PASSES.length;
        setPassIndex(nextIndex);
        render(nextIndex);
    };

    const onDownload = () => {
        if (!scene.current) {
            return;
        }
        exportImage(scene.current).then((dataUri) => {
            saveAs(dataUri, `boarding-pass-${pass.flightNumber.replace(' ', '-')}.png`);
        });
    };

    return (
        <div className="demo-container">
            <div className="ticket-viewport">
                <div
                    ref={surfaceRef}
                    role="img"
                    aria-label={ariaLabel}
                    style={{ width: SURFACE_WIDTH, height: SURFACE_HEIGHT }}
                />
            </div>
            <div className="toolbar">
                <Button themeColor="primary" onClick={onGenerate}>
                    Check in next passenger
                </Button>
                <Button fillMode="outline" onClick={onDownload}>
                    Download as PNG
                </Button>
            </div>
        </div>
    );
};

export default App;
