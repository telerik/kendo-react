---
title: MapHandle
description: "Learn how to build custom functionality when working with the React Map by Kendo UI with the help of the MapHandle."
api_reference: true
type: inner_api
slug: api_map_maphandle
---

# MapHandle
Represent the `ref` of the Map component.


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


#### element


</td>
<td type class="table-cell-type">


<code>


"null" | HTMLDivElement


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The current root DOM element or `null`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### eventOffset


</td>
<td type class="table-cell-type">


<code>


(e: any) => undefined | Point


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Returns the event coordinates relative to the map element.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### eventToLayer


</td>
<td type class="table-cell-type">


<code>


(e: any) => undefined | Point


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Retrieves projected (layer) coordinates that correspond to this mouse event.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### eventToLocation


</td>
<td type class="table-cell-type">


<code>


(e: any) => undefined | Point


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Retrieves the geographic location that correspond to this mouse event.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### eventToView


</td>
<td type class="table-cell-type">


<code>


(e: any) => undefined | Point


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Retrieves relative (view) coordinates that correspond to this mouse event.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### extent


</td>
<td type class="table-cell-type">


<code>


undefined | [Extent]({% slug api_map_extent %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The extent (visible area) of the map.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### layers


</td>
<td type class="table-cell-type">


<code>


[MapLayer]({% slug api_map_maplayer %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The marker layers instances.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### layerToLocation


</td>
<td type class="table-cell-type">


<code>


(point: number[] | Point, zoom?: number) => undefined | [Location]({% slug api_map_location %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Transforms layer (projected) coordinates to geographical location.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### loadMarkers


</td>
<td type class="table-cell-type">


<code>


(newMarkers: any[]) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Load markers in the Map. This method will clear the current markers and show the new ones.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### locationToLayer


</td>
<td type class="table-cell-type">


<code>


(location: number[] | [Location]({% slug api_map_location %}), zoom?: number) => undefined | Point


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Returns the layer (projected) coordinates that correspond to a geographical location.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### locationToView


</td>
<td type class="table-cell-type">


<code>


(location: number[] | [Location]({% slug api_map_location %})) => undefined | Point


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Returns the view (relative) coordinates that correspond to a geographical location.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### props


</td>
<td type class="table-cell-type">


<code>


Readonly&lt;[MapProps]({% slug api_map_mapprops %})&gt;


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The props of the Map component.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### resize


</td>
<td type class="table-cell-type">


<code>


() => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Detects the size of the container and redraws the Map.
Resizing is automatic unless you set the `resizeRateLimit` option to `0`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### viewSize


</td>
<td type class="table-cell-type">


<code>


() => { height: number; width: number; }


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Retrieves the size of the visible portion of the map.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### viewToLocation


</td>
<td type class="table-cell-type">


<code>


(point: number[] | Point, zoom?: number) => undefined | [Location]({% slug api_map_location %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Returns the geographical location that correspond to the view (relative) coordinates.


</td>
</tr>
</tbody>
</table>



