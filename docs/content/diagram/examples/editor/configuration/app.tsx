import * as React from 'react';
import {
    CapType,
    ConnectionDefaults,
    ConnectionOptions,
    Diagram,
    diagramEditingContentDefaults,
    DiagramEditor,
    DiagramEditorProps,
    DiagramWidget,
    FlowchartShapeType,
    Point,
    Shape,
    ShapeConnector,
    ShapeDefaults,
    ShapeOptions,
    ToolbarTools
} from '@progress/kendo-react-diagram';
import { useConfigurator } from '@docs-shared/configurator';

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

type MainPreset = 'full' | 'navigation' | 'insert';
type ShapePreset = 'full' | 'appearance' | 'arrange';
type ConnectionPreset = 'full' | 'line' | 'label';
type TextPreset = 'full' | 'emphasis';

interface EditorConfiguratorValues {
    showMainToolbar: boolean;
    mainPosition: 'top' | 'bottom';
    mainTools: MainPreset;
    showShapeToolbar: boolean;
    shapeTools: ShapePreset;
    showConnectionToolbar: boolean;
    connectionTools: ConnectionPreset;
    showTextToolbar: boolean;
    textTools: TextPreset;
}

const MAIN_TOOL_SETS: Record<MainPreset, ToolbarTools> = {
    full: ['undo', 'redo', 'separator', 'select', 'pan', 'separator', 'text'],
    navigation: ['undo', 'redo', 'separator', 'select', 'pan'],
    insert: ['select', 'separator', 'text']
};

const SHAPE_TOOL_SETS: Record<ShapePreset, ToolbarTools> = {
    full: [
        'backColor',
        'separator',
        'borderWidth',
        'borderColor',
        'borderStyle',
        'separator',
        'toFront',
        'toBack',
        'separator',
        'rotateLeft',
        'rotateRight',
        'separator',
        'duplicate',
        'delete'
    ],
    appearance: ['backColor', 'separator', 'borderWidth', 'borderColor', 'borderStyle'],
    arrange: ['toFront', 'toBack', 'separator', 'rotateLeft', 'rotateRight', 'separator', 'duplicate', 'delete']
};

const CONNECTION_TOOL_SETS: Record<ConnectionPreset, ToolbarTools> = {
    full: [
        'color',
        'separator',
        'width',
        'separator',
        'style',
        'separator',
        'text',
        'separator',
        'startCap',
        'separator',
        'type',
        'separator',
        'endCap',
        'separator',
        'delete'
    ],
    line: ['color', 'separator', 'width', 'separator', 'style', 'separator', 'type'],
    label: ['text', 'separator', 'startCap', 'separator', 'endCap', 'separator', 'delete']
};

const TEXT_TOOL_SETS: Record<TextPreset, ToolbarTools> = {
    full: [
        'color',
        'separator',
        'fontSize',
        'separator',
        'fontType',
        'separator',
        'bold',
        'italic',
        'underline',
        'separator',
        'align'
    ],
    emphasis: ['fontSize', 'separator', 'bold', 'italic', 'underline', 'separator', 'align']
};

const DEFAULT_CONFIG: EditorConfiguratorValues = {
    showMainToolbar: true,
    mainPosition: 'top',
    mainTools: 'full',
    showShapeToolbar: true,
    shapeTools: 'full',
    showConnectionToolbar: true,
    connectionTools: 'full',
    showTextToolbar: true,
    textTools: 'full'
};

const shapeWidth = 150;
const shapeHeight = 100;

const shapes: ShapeOptions[] = [
    {
        id: 'order',
        type: FlowchartShapeType.Terminator,
        x: 237,
        y: 50,
        width: 216,
        height: 100,
        fill: { color: '#CFE2FF' },
        stroke: { color: '#9EC5FE', width: 4 },
        content: { blocks: [{ children: [{ text: 'Order received' }] }] },
        accessibility: { ariaLabel: 'Order received' }
    },
    {
        id: 'inventory',
        type: FlowchartShapeType.Process,
        x: 270,
        y: 218,
        width: shapeWidth,
        height: shapeHeight,
        fill: { color: '#E2D9F3' },
        stroke: { color: '#C5B3E6', width: 4 },
        content: { blocks: [{ children: [{ text: 'Check inventory' }] }] },
        accessibility: { ariaLabel: 'Check inventory' }
    },
    {
        id: 'available',
        type: FlowchartShapeType.Decision,
        x: 245,
        y: 386,
        width: 200,
        height: shapeHeight,
        fill: { color: '#fff' },
        stroke: { color: '#FFE69C', width: 4 },
        content: { blocks: [{ children: [{ text: 'Items available?' }] }] },
        accessibility: { ariaLabel: 'Are the items available?' }
    },
    {
        id: 'restock',
        type: FlowchartShapeType.Document,
        x: 50,
        y: 554,
        width: shapeWidth,
        height: shapeHeight,
        fill: { color: '#fff' },
        stroke: { color: '#C1F0E2', width: 4 },
        content: { blocks: [{ children: [{ text: 'Request restock' }] }] },
        accessibility: { ariaLabel: 'Request restock' }
    },
    {
        id: 'pack',
        type: FlowchartShapeType.Process,
        x: 490,
        y: 554,
        width: shapeWidth,
        height: shapeHeight,
        fill: { color: '#E2D9F3' },
        stroke: { color: '#C5B3E6', width: 4 },
        content: { blocks: [{ children: [{ text: 'Pack and ship' }] }] },
        accessibility: { ariaLabel: 'Pack and ship' }
    }
];

const connections: ConnectionOptions[] = [
    { from: 'order', to: 'inventory' },
    { from: 'inventory', to: 'available' },
    { from: 'available', to: 'restock', content: { blocks: [{ children: [{ text: 'No' }] }] } },
    { from: 'restock', to: 'inventory' },
    { from: 'available', to: 'pack', content: { blocks: [{ children: [{ text: 'Yes' }] }] } }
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
    const config = useConfigurator({
        sections: [
            {
                label: 'Main toolbar',
                controls: [
                    { type: 'checkbox', name: 'showMainToolbar', label: 'Show main toolbar', defaultValue: true },
                    {
                        type: 'segmented',
                        name: 'mainPosition',
                        defaultValue: 'top',
                        options: [
                            { label: 'Top', value: 'top' },
                            { label: 'Bottom', value: 'bottom' }
                        ]
                    },
                    {
                        type: 'dropdown',
                        name: 'mainTools',
                        defaultValue: 'full',
                        options: [
                            { value: 'full', label: 'Workflow tools' },
                            { value: 'navigation', label: 'Navigation tools' },
                            { value: 'insert', label: 'Insert tools' }
                        ]
                    }
                ]
            },
            {
                label: 'Shape toolbar',
                controls: [
                    { type: 'checkbox', name: 'showShapeToolbar', label: 'Show shape toolbar', defaultValue: true },
                    {
                        type: 'dropdown',
                        name: 'shapeTools',
                        defaultValue: 'full',
                        options: [
                            { value: 'full', label: 'Appearance and arrange tools' },
                            { value: 'appearance', label: 'Appearance tools' },
                            { value: 'arrange', label: 'Arrange tools' }
                        ]
                    }
                ]
            },
            {
                label: 'Connection toolbar',
                controls: [
                    {
                        type: 'checkbox',
                        name: 'showConnectionToolbar',
                        label: 'Show connection toolbar',
                        defaultValue: true
                    },
                    {
                        type: 'dropdown',
                        name: 'connectionTools',
                        defaultValue: 'full',
                        options: [
                            { value: 'full', label: 'All connection tools' },
                            { value: 'line', label: 'Line tools' },
                            { value: 'label', label: 'Label and cap tools' }
                        ]
                    }
                ]
            },
            {
                label: 'Text toolbar',
                controls: [
                    { type: 'checkbox', name: 'showTextToolbar', label: 'Show text toolbar', defaultValue: true },
                    {
                        type: 'dropdown',
                        name: 'textTools',
                        defaultValue: 'full',
                        options: [
                            { value: 'full', label: 'All text tools' },
                            { value: 'emphasis', label: 'Text emphasis tools' }
                        ]
                    }
                ]
            }
        ]
    }) as Partial<EditorConfiguratorValues>;

    const currentConfig: EditorConfiguratorValues = { ...DEFAULT_CONFIG, ...config };

    React.useEffect(() => {
        diagramRef.current?.bringIntoView(diagramRef.current.shapes);
    }, []);

    const toolbars: DiagramEditorProps['toolbars'] = {
        diagram: currentConfig.showMainToolbar
            ? { position: currentConfig.mainPosition, tools: MAIN_TOOL_SETS[currentConfig.mainTools] }
            : false,
        shape: currentConfig.showShapeToolbar ? { tools: SHAPE_TOOL_SETS[currentConfig.shapeTools] } : false,
        connection: currentConfig.showConnectionToolbar
            ? { tools: CONNECTION_TOOL_SETS[currentConfig.connectionTools] }
            : false,
        text: currentConfig.showTextToolbar
            ? {
                  tools: TEXT_TOOL_SETS[currentConfig.textTools]
              }
            : false
    };

    return (
        <section aria-label="Configurable order fulfillment diagram editor">
            <Diagram
                ref={diagramRef}
                shapes={shapes}
                connections={connections}
                shapeDefaults={shapeDefaults}
                connectionDefaults={connectionDefaults}
                zoom={0.9}
                ariaLabel="Order fulfillment workflow"
                style={{ height: 600, width: '100%' }}
            >
                <DiagramEditor toolbars={toolbars} />
            </Diagram>
        </section>
    );
};

export default App;
