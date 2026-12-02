---
title: ConnectionOptions
description: "Learn how to build custom functionality when working with the React Diagram by Kendo UI with the help of the ConnectionOptions."
api_reference: true
type: inner_api
slug: api_diagram_connectionoptions
---

# ConnectionOptions
Defines the configuration options for diagram connections.
Extends the base connection options and adds tooltip support.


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


#### accessibility?


</td>
<td type class="table-cell-type">


<code>


[AccessibilityOptions]({% slug api_diagram_accessibilityoptions %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines accessibility options for the connection.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### content?


</td>
<td type class="table-cell-type">


<code>


[ConnectionContent]({% slug api_diagram_connectioncontent %}) | [ConnectionRichTextContent]({% slug api_diagram_connectionrichtextcontent %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the label displayed on the connection path.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### cornerRadius?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">


<code>


0


</code>


</td>
<td class="table-cell-comment">


Defines the corner radius of the connection.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### dataItem?


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the connection dataItem.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### editable?


</td>
<td type class="table-cell-type">


<code>


boolean | [ConnectionDefaultsEditable]({% slug api_diagram_connectiondefaultseditable %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the editing behavior of the connections.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### endCap?


</td>
<td type class="table-cell-type">


<code>


string | [ConnectionCap]({% slug api_diagram_connectioncap %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The connections end cap configuration.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### from?


</td>
<td type class="table-cell-type">


<code>


[ConnectionEndpointDefinition]({% slug api_diagram_connectionendpointdefinition %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The source of the connection. Can be a shape id, a shape/connector reference, or an object with XY-coordinates.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### fromConnector?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the name of the source shape connector that should be used by default.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### hover?


</td>
<td type class="table-cell-type">


<code>


{ stroke?: { color?: string; }; }


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the default styling that is applied when the user hovers over a connection.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### id?


</td>
<td type class="table-cell-type">


<code>


string | number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The unique identifier for a connection.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### locks?


</td>
<td type class="table-cell-type">


<code>


[ConnectionLock]({% slug api_diagram_connectionlock %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the connection routing locks as absolute x/y axis values in global diagram coordinates.
Applicable only when the connection type is set to "cascading".


</td>
</tr>
<tr>
<td class="table-cell-name">


#### points?


</td>
<td type class="table-cell-type">


<code>


[Coordinate]({% slug api_diagram_coordinate %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the intermediate routing points of the connection in global coordinates.
Applicable only when the connection type is set to "polyline".


</td>
</tr>
<tr>
<td class="table-cell-name">


#### selectable?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies if connections can be selected.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### selection?


</td>
<td type class="table-cell-type">


<code>


{ handles?: { fill?: string | { color?: string; }; height?: number; stroke?: { color?: string; }; width?: number; }; }


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the connections selection configuration.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### startCap?


</td>
<td type class="table-cell-type">


<code>


string | [ConnectionCap]({% slug api_diagram_connectioncap %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The connection start cap configuration or type name.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### stroke?


</td>
<td type class="table-cell-type">


<code>


string | [Stroke]({% slug api_diagram_stroke %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the connection line configuration.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### to?


</td>
<td type class="table-cell-type">


<code>


[ConnectionEndpointDefinition]({% slug api_diagram_connectionendpointdefinition %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The target of the connection. Can be a shape id, a shape/connector reference, or an object with XY-coordinates.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### toConnector?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the name of the target shape connector that should be used by default.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### tooltip?


</td>
<td type class="table-cell-type">


<code>


[TooltipOptions]({% slug api_diagram_tooltipoptions %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the tooltip that displays when you hover over the connection.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### tooltipText?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the text content displayed in the tooltip.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### type?


</td>
<td type class="table-cell-type">


<code>


[ConnectionType]({% slug api_diagram_connectiontype %})


</code>


</td>
<td class="table-cell-default">


<code>


"cascading"


</code>


</td>
<td class="table-cell-comment">


Specifies the connections type. The supported values are:
- "polyline": connects the defined intermediate points.
- "cascading": discards given points and defines a cascading path between the endpoints.





</td>
</tr>
</tbody>
</table>



