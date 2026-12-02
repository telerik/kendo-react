import * as React from 'react';
import {
    Diagram,
    ShapeDefaults,
    ConnectionDefaults,
    DiagramWidget,
    CapType,
    Point,
    Shape,
    ShapeConnector
} from '@progress/kendo-react-diagram';
import { shapes, connections } from './data';

const CONNECTOR_GAP = 3;

const gapConnector = (name: 'top' | 'right' | 'bottom' | 'left'): ShapeConnector => ({
    name,
    position: (shape: Shape) => {
        const edge = shape.getPosition(name);
        const center = shape.getPosition('center');
        const dx = edge.x - center.x;
        const dy = edge.y - center.y;
        const length = Math.hypot(dx, dy) || 1;

        return edge.plus(new Point((dx / length) * CONNECTOR_GAP, (dy / length) * CONNECTOR_GAP));
    }
});

const shapeDefaults: ShapeDefaults = {
    connectors: [
        gapConnector('top'),
        gapConnector('right'),
        gapConnector('bottom'),
        gapConnector('left'),
        { name: 'auto' }
    ],
    stroke: { color: '#000', width: 1 },
    cornerRadius: 8,
    content: { fontSize: 16, fontWeight: '600', color: '#212529' },
    tooltip: { visible: true, cssClass: 'custom-tooltip' }
};

const connectionDefaults: ConnectionDefaults = {
    endCap: CapType.LineArrow,
    stroke: { color: '#4E4E4E', width: 2 },
    content: { color: '#212529', fontSize: 16 },
    tooltip: { visible: true, cssClass: 'custom-tooltip' }
};

const App = () => {
    const diagramRef = React.useRef<DiagramWidget>(null);

    React.useEffect(() => {
        if (diagramRef.current) {
            diagramRef.current.bringIntoView(diagramRef.current.shapes);
        }
    }, []);

    return (
        <Diagram
            ref={diagramRef}
            shapes={shapes}
            connections={connections}
            shapeDefaults={shapeDefaults}
            connectionDefaults={connectionDefaults}
            zoom={0.6}
            zoomMin={0.5}
            zoomMax={1.5}
            style={{ height: 680 }}
        />
    );
};

export default App;
