---
title: Diagram Editor
description: 'Learn how to use and configure the KendoReact Diagram Editor toolbars for editing shapes, connections, and text.'
slug: diagram_editor
position: 45
tier: premium
tag: new
release_tag: Q4 2026
components: ['diagram']
---

# Diagram Editor

The [KendoReact Diagram](slug:overview_diagram) Editor adds a main toolbar and contextual toolbars to a Diagram. Use the editor to let users perform rich-text editing, insert and format shapes, connections, and text directly on the canvas.

When hovering over the Diagram, the default editor displays a main toolbar above the component for undo, redo, selection, panning, text insertion, and shape insertion actions.

The following example demonstrates the Diagram Editor with a patient intake workflow. Select a shape or connection to open its toolbar. Double-click shape or connection text to edit it.

<demo metaUrl="diagram/editor/overview/" height="800"></demo>

## Using the Diagram Editor

The Diagram Editor provides a main toolbar for canvas actions and contextual toolbars for selected shapes, connections, and text.

The following table summarizes the actions available in each default editing context.

<table>
    <colgroup>
        <col style="width: 22%" />
        <col style="width: 78%" />
    </colgroup>
    <thead>
        <tr>
            <th>Editing context</th>
            <th>Available actions</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><a href="slug:api_diagram_shapeoptions"><code>Shape</code></a></td>
            <td>Select a shape to open its toolbar. Change its type, fill, border width, border color, or border style; change its stacking order; rotate, duplicate, or delete it.</td>
        </tr>
        <tr>
            <td><a href="slug:api_diagram_connectionoptions"><code>Connection</code></a></td>
            <td>Select a connection to open its toolbar. Change its line color, width, style, route type, or start and end caps; edit its label or delete it.</td>
        </tr>
        <tr>
            <td>Text</td>
            <td>Double-click shape or connection text to open the rich-text editor. The content uses <a href="slug:api_diagram_shaperichtextcontent"><code>ShapeRichTextContent</code></a> or <a href="slug:api_diagram_connectionrichtextcontent"><code>ConnectionRichTextContent</code></a>. Change its color, font family, font size, bold, italic, underline, or alignment. Shape text also supports vertical alignment.</td>
        </tr>
    </tbody>
</table>

## Configuring the Diagram Editor

The Diagram renders its editor through the [`DiagramEditor`](slug:api_diagram_diagrameditor) component. To add the editor to a Diagram, place the [`DiagramEditor`](slug:api_diagram_diagrameditor) as a child of the [`Diagram`](slug:api_diagram_diagram):

```tsx App.tsx
import { Diagram, DiagramEditor } from '@progress/kendo-react-diagram';
import { shapes, connections } from './data';

const App = () => (
    <Diagram shapes={shapes} connections={connections} style={{ height: 500 }}>
        <DiagramEditor />
    </Diagram>
);

export default App;
```
```tsx data.ts
import type { ConnectionOptions, ShapeOptions } from '@progress/kendo-react-diagram';

export const shapes: ShapeOptions[] = [
    { id: 'start', x: 100, y: 100, content: { text: 'Start' } },
    { id: 'process', x: 300, y: 100, content: { text: 'Process' } }
];

export const connections: ConnectionOptions[] = [{ from: 'start', to: 'process' }];
```

### Customizing Toolbars

The Diagram Editor provides a main toolbar and contextual toolbars for shapes, connections, and text. Use the [`toolbars`](slug:api_diagram_diagrameditorprops#toolbars) prop to configure each of these toolbars.

Set a toolbar option in `toolbars` to `false` to hide that toolbar, `true` to show its defaults, or provide an options object to customize its controls.

The following table summarizes the configuration options for each toolbar:

<table>
    <colgroup>
        <col style="width: 18%" />
        <col style="width: 20%" />
        <col style="width: 62%" />
    </colgroup>
    <thead>
        <tr>
            <th>Toolbar</th>
            <th>Configuration property</th>
            <th>Options</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Main</td>
            <td><a href="slug:api_diagram_maintoolbaroptions"><code>diagram</code></a></td>
            <td><a href="slug:api_diagram_maintoolbaroptions#tools"><code>tools</code></a> specifies controls, and <a href="slug:api_diagram_maintoolbaroptions#position"><code>position</code></a> places the toolbar at the top or bottom of the Diagram.</td>
        </tr>
        <tr>
            <td>Shape</td>
            <td><a href="slug:api_diagram_shapetoolbaroptions"><code>shape</code></a></td>
            <td><a href="slug:api_diagram_shapetoolbaroptions#tools"><code>tools</code></a> specifies shape editing controls.</td>
        </tr>
        <tr>
            <td>Connection</td>
            <td><a href="slug:api_diagram_connectiontoolbaroptions"><code>connection</code></a></td>
            <td><a href="slug:api_diagram_connectiontoolbaroptions#tools"><code>tools</code></a> specifies connection editing controls.</td>
        </tr>
        <tr>
            <td>Text</td>
            <td><a href="slug:api_diagram_texttoolbaroptions"><code>text</code></a></td>
            <td><a href="slug:api_diagram_texttoolbaroptions#tools"><code>tools</code></a> specifies text formatting controls, while <a href="slug:api_diagram_texttoolbaroptions#fontnames"><code>fontNames</code></a> and <a href="slug:api_diagram_texttoolbaroptions#fontsizes"><code>fontSizes</code></a> define the available font families and font sizes.</td>
        </tr>
    </tbody>
</table>

Use the following demo to compare toolbar visibility, placement, and preset tool sets. Select a shape or connection to open its contextual toolbar, or double-click a label to edit text.

<demo metaUrl="diagram/editor/configuration/" height="800"></demo>

The **Component Properties** configurator in the above example demonstrates predefined toolbar presets. To specify the desired individual controls or add separators, configure the [`toolbars`](slug:api_diagram_diagrameditorprops#toolbars) input directly.

You can add a `'separator'` in a toolbar's `tools` array to divide groups of controls. The supported identifiers are listed in the [`ToolbarTools`](slug:api_diagram_toolbartools) API reference. The following snippet shows how to configure a bottom main toolbar with separators, a focused shape toolbar, no connection toolbar, and limited font choices:

```tsx App.tsx
import { Diagram, DiagramEditor } from '@progress/kendo-react-diagram';
import { shapes, connections } from './data';
import { toolbars } from './editor-config';

const App = () => (
    <Diagram shapes={shapes} connections={connections} style={{ height: 500 }}>
        <DiagramEditor toolbars={toolbars} />
    </Diagram>
);

export default App;
```
```tsx editor-config.ts
import type { DiagramEditorProps, FontSizeItem, FontTypeItem } from '@progress/kendo-react-diagram';

const fontTypes: FontTypeItem[] = [
    { text: 'Arial', value: 'Arial, sans-serif' },
    { text: 'Georgia', value: 'Georgia, serif' }
];

const fontSizes: FontSizeItem[] = [
    { text: '14', value: '14px' },
    { text: '18', value: '18px' },
    { text: '24', value: '24px' }
];

export const toolbars: DiagramEditorProps['toolbars'] = {
    diagram: {
        position: 'bottom',
        tools: ['undo', 'redo', 'separator', 'select', 'pan', 'text', 'shape']
    },
    shape: {
        tools: ['backColor', 'borderColor', 'separator', 'duplicate', 'delete']
    },
    connection: false,
    text: {
        tools: ['fontType', 'fontSize', 'separator', 'bold', 'italic', 'underline', 'align'],
        fontNames: fontTypes,
        fontSizes
    }
};
```

### Limiting Available Shapes

Use the [`shapes`](slug:api_diagram_diagrameditorprops#shapes) prop on `DiagramEditor` to limit the flowchart shape types available from the main toolbar and shape toolbar. The following example defines three [`FlowchartShapeType`](slug:api_diagram_flowchartshapetype) values and applies them to the editor:

```tsx App.tsx
import { Diagram, DiagramEditor } from '@progress/kendo-react-diagram';
import { shapes, connections } from './data';
import { availableShapes } from './editor-shapes';

const App = () => (
    <Diagram shapes={shapes} connections={connections}>
        <DiagramEditor shapes={availableShapes} />
    </Diagram>
);

export default App;
```
```tsx editor-shapes.ts
import { FlowchartShapeType } from '@progress/kendo-react-diagram';

export const availableShapes = [FlowchartShapeType.Terminator, FlowchartShapeType.Process, FlowchartShapeType.Decision];
```

### Customizing Text Options

Set [`fontTypes`](slug:api_diagram_diagrameditorprops#fonttypes) and [`fontSizes`](slug:api_diagram_diagrameditorprops#fontsizes) on `DiagramEditor` to provide shared font family and size choices for the text toolbar. The text toolbar's [`fontNames`](slug:api_diagram_texttoolbaroptions#fontnames) and [`fontSizes`](slug:api_diagram_texttoolbaroptions#fontsizes) options can override the corresponding shared choices.

The following example defines shared font lists, then limits the text toolbar to two fonts and two sizes:

```tsx App.tsx
import { Diagram, DiagramEditor } from '@progress/kendo-react-diagram';
import { shapes, connections } from './data';
import { fontTypes, fontSizes, toolbars } from './text-editor-config';

const App = () => (
    <Diagram shapes={shapes} connections={connections}>
        <DiagramEditor fontTypes={fontTypes} fontSizes={fontSizes} toolbars={toolbars} />
    </Diagram>
);

export default App;
```
```tsx text-editor-config.ts
import type { DiagramEditorProps, FontSizeItem, FontTypeItem } from '@progress/kendo-react-diagram';

export const fontTypes: FontTypeItem[] = [
    { text: 'Arial', value: 'Arial, sans-serif' },
    { text: 'Georgia', value: 'Georgia, serif' },
    { text: 'Courier New', value: '"Courier New", monospace' }
];

export const fontSizes: FontSizeItem[] = [
    { text: '14', value: '14px' },
    { text: '18', value: '18px' },
    { text: '24', value: '24px' }
];

export const toolbars: DiagramEditorProps['toolbars'] = {
    text: {
        tools: ['fontType', 'fontSize', 'separator', 'bold', 'italic'],
        fontNames: fontTypes.slice(0, 2),
        fontSizes: fontSizes.slice(1)
    }
};
```

## Suggested Links

-   [Diagram Shapes](slug:shapes_diagram)
-   [Diagram Connections](slug:connections_diagram)
-   [Workflow Diagrams](slug:workflow_diagram)
-   [Diagram Events](slug:events_diagram)
-   [Diagram Editor API](slug:api_diagram_diagrameditor)
