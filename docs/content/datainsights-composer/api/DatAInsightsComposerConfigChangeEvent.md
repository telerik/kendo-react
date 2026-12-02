---
title: DatAInsightsComposerConfigChangeEvent
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerConfigChangeEvent."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerconfigchangeevent
---

# DatAInsightsComposerConfigChangeEvent
Event args raised whenever a new, validated set of component configurations is produced.

In controlled mode (`configs` supplied) nothing renders differently until the host
echoes `values` back through the `configs` prop.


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


#### datasetSwitched?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


`true` when a follow-up prompt moved the report to another dataset. The `origin` is still
`'refine'`, but `values` is a new report generated against the `datasetId` of each config,
not a refinement of the previous one. Absent otherwise.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### origin


</td>
<td type class="table-cell-type">


<code>


"remove" | "generate" | "refine" | "history" | "discard"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


What produced the configuration. A `'remove'` origin carries an empty `values` array.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### prompt?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The prompt that produced it; absent for history, discard and remove origins.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### values


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsConfig]({% slug api_datainsights-composer_datainsightsconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The new configurations.


</td>
</tr>
</tbody>
</table>



