---
title: DatAInsightsComposerConfirmEvent
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerConfirmEvent."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerconfirmevent
---

# DatAInsightsComposerConfirmEvent
Payload passed to the built-in `onConfirm` callback.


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


The current configurations.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### datasetId?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The active (home) dataset when the host supplied one. Configurations can be bound to other
datasets, for example after a follow-up switched dataset: read each one's own `datasetId`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### historyId


</td>
<td type class="table-cell-type">


<code>


"null" | string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The selected History item, or `null` when the confirmed configs are not in History.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### json


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Pretty-printed `configs`, for hosts that persist the raw JSON.


</td>
</tr>
</tbody>
</table>



