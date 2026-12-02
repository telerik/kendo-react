---
title: DatAInsightsComposerDiscardEvent
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerDiscardEvent."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerdiscardevent
---

# DatAInsightsComposerDiscardEvent
Context passed to `onDiscard` when the edit baseline is restored.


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


The configurations restored by Discard.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### currentHistoryId


</td>
<td type class="table-cell-type">


<code>


"null" | string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The History item selected by Discard, or `null` when the baseline is not a History item.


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
datasets: read each one's own `datasetId`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### history


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsComposerHistory]({% slug api_datainsights-composer_datainsightscomposerhistory %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The History items restored by Discard.


</td>
</tr>
</tbody>
</table>



