---
title: DatAInsightsComposerPromptCancelEvent
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerPromptCancelEvent."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerpromptcancelevent
---

# DatAInsightsComposerPromptCancelEvent
Event args raised when an in-flight AI request is abandoned.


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


#### operation


</td>
<td type class="table-cell-type">


<code>


"generate" | "refine"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The operation that was abandoned.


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


The prompt that was in flight.


</td>
</tr>
</tbody>
</table>



