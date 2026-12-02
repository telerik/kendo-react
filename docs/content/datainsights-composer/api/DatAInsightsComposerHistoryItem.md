---
title: DatAInsightsComposerHistoryItem
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerHistoryItem."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerhistoryitem
---

# DatAInsightsComposerHistoryItem
A snapshot of the rendered configs produced by a successful generate or refine, so they
can be restored later.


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


#### configs


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsConfig]({% slug api_datainsights-composer_datainsightsconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The configs produced by `prompt`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### createdAt


</td>
<td type class="table-cell-type">


<code>


string | number | Date


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Set to `new Date()` when created. A JSON-serialized ISO string or epoch number is also accepted.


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


Unique within a single `DatAInsightsComposer` instance.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### prompt


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The prompt that produced these configs.


</td>
</tr>
</tbody>
</table>



