import * as React from 'react';
import {
    CapType,
    ConnectionDefaults,
    ConnectionOptions,
    Diagram,
    diagramEditingContentDefaults,
    DiagramEditor,
    DiagramWidget,
    FlowchartShapeType,
    Point,
    Shape,
    ShapeConnector,
    ShapeDefaults,
    ShapeOptions
} from '@progress/kendo-react-diagram';
import { InfoPopup } from '@docs-shared/info-popup/InfoPopup';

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

const editorShapes: FlowchartShapeType[] = [
    FlowchartShapeType.Terminator,
    FlowchartShapeType.Process,
    FlowchartShapeType.Decision,
    FlowchartShapeType.Document
];

const shapeWidth = 150;
const shapeHeight = 100;

const shapes: ShapeOptions[] = [
    {
        id: 'start',
        type: FlowchartShapeType.Terminator,
        x: 237,
        y: 50,
        width: 216,
        height: 100,
        fill: { color: '#CFE2FF' },
        stroke: { color: '#9EC5FE', width: 4 },
        content: { blocks: [{ children: [{ text: 'Receive appointment request' }] }] },
        accessibility: { ariaLabel: 'Receive appointment request' }
    },
    {
        id: 'verify',
        type: FlowchartShapeType.Process,
        x: 270,
        y: 218,
        width: shapeWidth,
        height: shapeHeight,
        fill: { color: '#E2D9F3' },
        stroke: { color: '#C5B3E6', width: 4 },
        content: { blocks: [{ children: [{ text: 'Verify patient details' }] }] },
        accessibility: { ariaLabel: 'Verify patient details' }
    },
    {
        id: 'decision',
        type: FlowchartShapeType.Decision,
        x: 245,
        y: 386,
        width: 200,
        height: shapeHeight,
        fill: { color: '#fff' },
        stroke: { color: '#FFE69C', width: 4 },
        content: { blocks: [{ children: [{ text: 'Details complete?' }] }] },
        accessibility: { ariaLabel: 'Are the patient details complete?' }
    },
    {
        id: 'clarify',
        type: FlowchartShapeType.Document,
        x: 50,
        y: 554,
        width: shapeWidth,
        height: shapeHeight,
        fill: { color: '#fff' },
        stroke: { color: '#C1F0E2', width: 4 },
        content: { blocks: [{ children: [{ text: 'Request clarification' }] }] },
        accessibility: { ariaLabel: 'Request clarification' }
    },
    {
        id: 'schedule',
        type: FlowchartShapeType.Terminator,
        x: 457,
        y: 554,
        width: 216,
        height: 100,
        fill: { color: '#CFE2FF' },
        stroke: { color: '#9EC5FE', width: 4 },
        content: { blocks: [{ children: [{ text: 'Schedule appointment' }] }] },
        accessibility: { ariaLabel: 'Schedule appointment' }
    }
];

const connections: ConnectionOptions[] = [
    { from: 'start', to: 'verify' },
    { from: 'verify', to: 'decision' },
    { from: 'decision', to: 'clarify', content: { blocks: [{ children: [{ text: 'No' }] }] } },
    { from: 'clarify', to: 'verify' },
    { from: 'decision', to: 'schedule', content: { blocks: [{ children: [{ text: 'Yes' }] }] } }
];

const connectionDefaults: ConnectionDefaults = {
    content: diagramEditingContentDefaults,
    stroke: { color: '#5A6B8C', width: 2 },
    endCap: CapType.LineArrow,
};

const shapeDefaults: ShapeDefaults = {
    connectors: [
        gapConnector('top'),
        gapConnector('right'),
        gapConnector('bottom'),
        gapConnector('left'),
        { name: 'auto' }
    ],
    content: { ...diagramEditingContentDefaults, color: '#212529' }
};

const App = () => {
    const diagramRef = React.useRef<DiagramWidget>(null);

    React.useEffect(() => {
        diagramRef.current?.bringIntoView(diagramRef.current.shapes);
    }, []);

    return (
        <section aria-label="Patient intake workflow editor">
            <InfoPopup>
                Select a shape or connection to open its toolbar. Double-click a shape or connection label to edit the
                text.
            </InfoPopup>
            <Diagram
                ref={diagramRef}
                shapes={shapes}
                connections={connections}
                shapeDefaults={shapeDefaults}
                connectionDefaults={connectionDefaults}
                zoom={0.9}
                ariaLabel="Patient intake workflow"
                style={{ height: 600, width: '100%' }}
            >
                <DiagramEditor shapes={editorShapes} />
            </Diagram>
        </section>
    );
};

export default App;
