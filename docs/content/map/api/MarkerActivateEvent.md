---
title: MarkerActivateEvent
description: "Learn how to build custom functionality when working with the React Map by Kendo UI with the help of the MarkerActivateEvent."
api_reference: true
type: inner_api
slug: api_map_markeractivateevent
---

# MarkerActivateEvent
Fires when a marker has been displayed and has a DOM element assigned.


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


#### layer


</td>
<td type class="table-cell-type">


<code>


[MapLayer]({% slug api_map_maplayer %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The marker layer instance.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### marker


</td>
<td type class="table-cell-type">


<code>


[MapMarker]({% slug api_map_mapmarker %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The marker instance.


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



