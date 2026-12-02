---
title: DiagramWidget
description: "Learn how to build custom functionality when working with the React Diagram by Kendo UI with the help of the DiagramWidget."
api_reference: true
type: inner_api
slug: api_diagram_diagramwidget
---

# DiagramWidget



<table class="api-table api-table-properties">
<thead>
<tr>
<th class="th-name">Name</th>
<th class="th-type">Type</th>
<th class="th-default">Default</th>
<th class="th-desc">Description</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td class="table-cell-name">


#### adornerLayer


</td>
<td type class="table-cell-type">


<code>


[Group]({% slug api_diagram_group %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The layer group that contains adorners for selection and editing.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### canvas


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The canvas element used for rendering the diagram.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### connections


</td>
<td type class="table-cell-type">


<code>


[Connection]({% slug api_diagram_connection %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Array of all connections in the diagram.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### element


</td>
<td type class="table-cell-type">


<code>


HTMLElement


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The HTML element that contains the diagram.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### events


</td>
<td type class="table-cell-type">


<code>


string[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Array of event names that this observable supports.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### id


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The unique identifier of the diagram.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### mainLayer


</td>
<td type class="table-cell-type">


<code>


[Group]({% slug api_diagram_group %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The main layer group that contains all diagram elements.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### options


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configuration options for the observable instance.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### pauseMouseHandlers


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Indicates whether mouse handlers should be paused.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### scrollable


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The scrollable container element.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### scroller


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The scroller component for panning.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### selector


</td>
<td type class="table-cell-type">


<code>


Selector


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The selector tool for area selection.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### shapes


</td>
<td type class="table-cell-type">


<code>


[Shape]({% slug api_diagram_shape %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Array of all shapes in the diagram.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### size?


</td>
<td type class="table-cell-type">


<code>


{ height: number; width: number; }


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The current size of the diagram viewport.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### toolService


</td>
<td type class="table-cell-type">


<code>


ToolService


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The tool service that manages diagram tools and interactions.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### undoRedoService


</td>
<td type class="table-cell-type">


<code>


[UndoRedoService]({% slug api_diagram_undoredoservice %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Service for managing undo/redo operations.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### wrapper


</td>
<td type class="table-cell-type">


<code>


HTMLElement


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The wrapper element for the diagram content.


</td>
</tr>
</tbody>
</table>



## Methods

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### addConnection


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Adds a connection to the diagram.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


connection


</td>
<td type>


<code>


[Connection]({% slug api_diagram_connection %})


</code>


</td>
<td>


The connection to add.


</td>
</tr>
<tr>
<td>


undoable?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


Whether the operation can be undone. Defaults to `true`.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Connection]({% slug api_diagram_connection %})


</code>


</td>
<td>


The newly created connection.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### addShape


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Adds a shape to the diagram.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


item


</td>
<td type>


<code>


[ShapeOptionsBase]({% slug api_diagram_shapeoptionsbase %}) | [Shape]({% slug api_diagram_shape %})


</code>


</td>
<td>


A Shape instance or shape configuration used to create one. If a plain object is passed, a new Shape is created from it e.g. `{ x: 10, y: 10, width: 100, height: 50 }`.


</td>
</tr>
<tr>
<td>


undoable?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


Indicates whether the operation should be added to the undo stack.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Shape]({% slug api_diagram_shape %})


</code>


</td>
<td>


The newly created shape.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### alignShapes


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Aligns shapes in the specified direction.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


direction?


</td>
<td type>


<code>


"left" | "right" | "top" | "bottom"


</code>


</td>
<td>


The alignment direction ('left', 'right', 'top', 'bottom')


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### bind


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Binds event handlers to one or more events.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


event


</td>
<td type>


<code>


[EventNames]({% slug api_diagram_eventnames %}) | {[key: string]: [Handler]({% slug api_diagram_handler %})}


</code>


</td>
<td>


The event name(s) to bind to, or an object mapping event names to handlers


</td>
</tr>
<tr>
<td>


handlers?


</td>
<td type>


<code>


[EventHandlers]({% slug api_diagram_eventhandlers %})


</code>


</td>
<td>


The event handler(s) to bind. Can be a function or an object mapping event names to handlers


</td>
</tr>
<tr>
<td>


one?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


If true, the handler will be executed only once and then automatically unbound


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Diagram]({% slug api_diagram_diagramwidget %})


</code>


</td>
<td>


The Observable instance for method chaining


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### boundingBox


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets the bounding rectangle of the given items.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


items


</td>
<td type>


<code>


[DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %}) | [DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %})[]


</code>


</td>
<td>


Shape, Connection or array of Shape and Connection instances.


</td>
</tr>
<tr>
<td>


origin?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


Boolean. Pass 'true' if you need to get the bounding box of the shapes without their rotation offset.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


The bounding rectangle of the items.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### bringIntoView


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Brings the specified items or rectangle into view.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


item


</td>
<td type>


<code>


[Rect]({% slug api_diagram_rect %}) | [DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %}) | [DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %})[]


</code>


</td>
<td>


A shape, connection, array of diagram items, or rectangle to bring into view.


</td>
</tr>
<tr>
<td>


options?


</td>
<td type>


<code>


{ align?: string; animate?: boolean; }


</code>


</td>
<td>


Options that control alignment and whether the pan is animated.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### clear


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Clears the diagram by removing all selections and elements, then reinitializes.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### connect


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Creates a connection between two endpoints (shapes, connectors, or points).





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


source


</td>
<td type>


<code>


[DiagramConnectionEndpoint]({% slug api_diagram_diagramconnectionendpoint %})


</code>


</td>
<td>


The source endpoint


</td>
</tr>
<tr>
<td>


target


</td>
<td type>


<code>


[DiagramConnectionEndpoint]({% slug api_diagram_diagramconnectionendpoint %})


</code>


</td>
<td>


The target endpoint


</td>
</tr>
<tr>
<td>


options?


</td>
<td type>


<code>


Partial&lt;[ConnectionOptionsBase]({% slug api_diagram_connectionoptionsbase %})&gt;


</code>


</td>
<td>


Optional connection configuration


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Connection]({% slug api_diagram_connection %})


</code>


</td>
<td>


The newly created connection


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### connected


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Determines whether two diagram endpoints are connected.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


source


</td>
<td type>


<code>


[DiagramConnectionEndpoint]({% slug api_diagram_diagramconnectionendpoint %})


</code>


</td>
<td>


The source shape, connector, or point.


</td>
</tr>
<tr>
<td>


target


</td>
<td type>


<code>


[DiagramConnectionEndpoint]({% slug api_diagram_diagramconnectionendpoint %})


</code>


</td>
<td>


The target shape, connector, or point.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


boolean


</code>


</td>
<td>


`true` when the endpoints are connected; otherwise, `false`.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### copy


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Copies the currently selected items to the clipboard.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### cut


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Cuts the currently selected items to the clipboard and removes them from the diagram.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### deselect


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Deselects items from the current selection.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


item?


</td>
<td type>


<code>


[DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %}) | [DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %})[]


</code>


</td>
<td>


The item(s) to deselect. If not provided, deselects all items.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### destroy


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Destroys the diagram and cleans up all resources.
Removes event listeners, destroys components, and clears all elements.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### destroyScroller


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Destroys the scroller component and removes its element.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### documentToModel


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a point from document coordinates to model coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in document coordinates


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in model coordinates


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### documentToView


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a point from document coordinates to view coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in document coordinates


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in view coordinates


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### exportDOMVisual


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Exports the diagram's DOM visual representation for rendering or export purposes.
Creates a clipped group containing the canvas content with proper transformations.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


Group


</code>


</td>
<td>


A drawing Group element containing the exported DOM visual


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### exportVisual


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Exports the diagram's visual representation with proper scaling based on zoom level.
Creates a scaled group containing the main layer content.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


Group


</code>


</td>
<td>


A drawing Group element containing the exported visual with inverse zoom scaling


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### first


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Binds event handlers to be executed first (prepends to the handlers list).
These handlers will be called before any previously bound handlers for the same event.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


eventName


</td>
<td type>


<code>


[EventNames]({% slug api_diagram_eventnames %})


</code>


</td>
<td>


The event name(s) to bind to


</td>
</tr>
<tr>
<td>


handlers


</td>
<td type>


<code>


[EventHandlers]({% slug api_diagram_eventhandlers %})


</code>


</td>
<td>


The event handler(s) to bind


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Diagram]({% slug api_diagram_diagramwidget %})


</code>


</td>
<td>


The Observable instance for method chaining


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### focus


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Sets focus to the diagram element.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


undefined | boolean


</code>


</td>
<td>


True if focus was set, undefined otherwise


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### getShapeById


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets a shape or connection by its unique identifier.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


id


</td>
<td type>


<code>


string


</code>


</td>
<td>


The unique identifier of the diagram item


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


undefined | [DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %})


</code>


</td>
<td>


The matching shape or connection, or undefined if not found


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### getShapeByModelId


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets a shape by its model ID.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


id


</td>
<td type>


<code>


string


</code>


</td>
<td>


The model ID of the shape


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


undefined | [Shape]({% slug api_diagram_shape %})


</code>


</td>
<td>


The shape with the specified model ID, or undefined if not found


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### getShapeByModelUid


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets a shape by its model UID.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


uid


</td>
<td type>


<code>


string


</code>


</td>
<td>


The model UID of the shape


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


undefined | [Shape]({% slug api_diagram_shape %})


</code>


</td>
<td>


The shape with the specified model UID, or undefined if not found


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### layerToModel


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a point from layer coordinates to model coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in layer coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The converted point in model coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### layerToModel


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a rectangle from layer coordinates to model coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


The rectangle in layer coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


The converted rectangle in model coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### layout


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Performs a diagram layout of the given type.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


options?


</td>
<td type>


<code>


{[key: string]: any}


</code>


</td>
<td>


Layout-specific options.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### load


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Loads diagram data and recreates shapes and connections.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


options


</td>
<td type>


<code>


[DiagramOptions]({% slug api_diagram_diagramoptions %})


</code>


</td>
<td>


The diagram options containing shapes and connections data


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### modelToDocument


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a point from model coordinates to document coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in model coordinates


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in document coordinates


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### modelToLayer


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a point from model coordinates to layer coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in model coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The converted point in layer coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### modelToLayer


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a rectangle from model coordinates to layer coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


The rectangle in model coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


The converted rectangle in layer coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### modelToView


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a point from model coordinates to view coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in model coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The converted point in view coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### modelToView


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a rectangle from model coordinates to view coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


The rectangle in model coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


The converted rectangle in view coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### one


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Binds event handlers that will be executed only once.
After execution, the handlers are automatically unbound.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


eventNames


</td>
<td type>


<code>


[EventNames]({% slug api_diagram_eventnames %})


</code>


</td>
<td>


The event name(s) to bind to


</td>
</tr>
<tr>
<td>


handlers


</td>
<td type>


<code>


[EventHandlers]({% slug api_diagram_eventhandlers %})


</code>


</td>
<td>


The event handler(s) to bind


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Diagram]({% slug api_diagram_diagramwidget %})


</code>


</td>
<td>


The Observable instance for method chaining


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### pan


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets the current pan offset of the diagram.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The current pan offset.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### pan


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Sets the pan offset of the diagram.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


pan


</td>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The new pan offset.


</td>
</tr>
<tr>
<td>


animate?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


Whether to animate the pan operation.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### panMode


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets whether pan mode is enabled.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


boolean


</code>


</td>
<td>


`true` when pan mode is enabled; otherwise, `false`.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### panMode


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Enables or disables pan mode. When enabled, the diagram can be panned by dragging the background.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


enabled


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


Whether to enable pan mode.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### paste


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Pastes items from the clipboard into the diagram.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### redo


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Executes the previous undoable action on top of the redo stack if any.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### remove


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Removes items (or single item) from the diagram.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


items


</td>
<td type>


<code>


[DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %}) | [DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %})[]


</code>


</td>
<td>


Shape, Connection or array of Shape and Connection instances.


</td>
</tr>
<tr>
<td>


undoable?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


Indicates whether the operation should be added to the undo stack.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### save


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Serializes the diagram to a JSON object containing shapes and connections.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


{ connections: [ConnectionOptionsBase]({% slug api_diagram_connectionoptionsbase %})[]; shapes: [ShapeOptionsBase]({% slug api_diagram_shapeoptionsbase %})[]; }


</code>


</td>
<td>


Object with shapes and connections arrays


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### select


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets the currently selected diagram items.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %})[]


</code>


</td>
<td>


The currently selected items.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### select


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Selects or deselects diagram items.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


item


</td>
<td type>


<code>


"false" | [DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %}) | [DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %})[]


</code>


</td>
<td>


The item or items to select, or `false` to deselect all items.


</td>
</tr>
<tr>
<td>


options?


</td>
<td type>


<code>


{ addToSelection?: boolean; }


</code>


</td>
<td>


The selection options.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### selectAll


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Selects all shapes and connections in the diagram.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### selectArea


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Selects shapes and connections within a rectangular area.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


rect


</td>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


The rectangular area to select items within


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### setOptions


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Sets options for the diagram by deep extending the current options.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


options


</td>
<td type>


<code>


[DiagramOptions]({% slug api_diagram_diagramoptions %})


</code>


</td>
<td>


The options to merge with current diagram options


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### toBack


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Sends to back the passed items.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


items?


</td>
<td type>


<code>


[DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %}) | [DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %})[]


</code>


</td>
<td>


Shape, Connection or array of Shape and Connection instances. If omitted, the current selection is used.


</td>
</tr>
<tr>
<td>


undoable?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


Whether the operation can be undone. Defaults to `true`.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### toFront


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Brings to front the passed items.


</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


items?


</td>
<td type>


<code>


[DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %}) | [DiagramSelectionItem]({% slug api_diagram_diagramselectionitem %})[]


</code>


</td>
<td>


Shape, Connection or array of Shape and Connection instances. If omitted, the current selection is used.


</td>
</tr>
<tr>
<td>


undoable?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


Whether the operation can be undone. Defaults to `true`.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### trigger


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Triggers an event, calling all bound handlers for that event.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


eventName


</td>
<td type>


<code>


string


</code>


</td>
<td>


The name of the event to trigger


</td>
</tr>
<tr>
<td>


eventArgs?


</td>
<td type>


<code>


any


</code>


</td>
<td>


Optional event arguments to pass to the handlers


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


boolean


</code>


</td>
<td>


True if any handler called preventDefault(), false otherwise


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### unbind


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Removes event handlers from events.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


eventName?


</td>
<td type>


<code>


string


</code>


</td>
<td>


The event name to unbind from. If undefined, all events are unbound


</td>
</tr>
<tr>
<td>


handler?


</td>
<td type>


<code>


[EventHandlers]({% slug api_diagram_eventhandlers %})


</code>


</td>
<td>


The specific handler to remove. If undefined, all handlers for the event are removed


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Diagram]({% slug api_diagram_diagramwidget %})


</code>


</td>
<td>


The Observable instance for method chaining


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### undo


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Executes the next undoable action on top of the undo stack if any.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### viewport


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets the viewport rectangle of the diagram.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


A Rect representing the current viewport


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### viewToDocument


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a point from view coordinates to document coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[PointLike]({% slug api_diagram_pointlike %})


</code>


</td>
<td>


The point in view coordinates


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in document coordinates


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### viewToModel


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a point from view coordinates to model coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The point in view coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


The converted point in model coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### viewToModel


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts a rectangle from view coordinates to model coordinates.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


point


</td>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


The rectangle in view coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Rect]({% slug api_diagram_rect %})


</code>


</td>
<td>


The converted rectangle in model coordinates.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### zoom


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets the current zoom level of the diagram.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


number


</code>


</td>
<td>


The current zoom level.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### zoom


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Sets the zoom level of the diagram.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


zoom


</td>
<td type>


<code>


number


</code>


</td>
<td>


The zoom level to set, where 1 represents 100%.


</td>
</tr>
<tr>
<td>


options?


</td>
<td type>


<code>


{ point?: [Point]({% slug api_diagram_point %}); zoom?: number; }


</code>


</td>
<td>


The zoom operation options.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


number


</code>


</td>
<td>


The applied zoom level.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>



