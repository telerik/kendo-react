---
title: PanEndEvent
description: "Learn how to build custom functionality when working with the React Map by Kendo UI with the help of the PanEndEvent."
api_reference: true
type: inner_api
slug: api_map_panendevent
---

# PanEndEvent
Fires after the map viewport has been moved.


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


#### center


</td>
<td type class="table-cell-type">


<code>


[Location]({% slug api_map_location %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The current map center.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### origin


</td>
<td type class="table-cell-type">


<code>


[Location]({% slug api_map_location %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The map origin (top left or NW corner).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### originalEvent


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The source DOM event instance


</td>
</tr>
<tr>
<td class="table-cell-name">


#### target


</td>
<td type class="table-cell-type">


<code>


[MapHandle]({% slug api_map_maphandle %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The `Map` component that triggered the event.


</td>
</tr>
</tbody>
</table>



