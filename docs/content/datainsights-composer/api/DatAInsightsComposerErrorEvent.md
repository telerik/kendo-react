---
title: DatAInsightsComposerErrorEvent
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerErrorEvent."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposererrorevent
---

# DatAInsightsComposerErrorEvent
Event args raised when an operation fails outright, as opposed to the AI declining
the request (which is a `'clarification'` or `'unsupported'` response, not an error).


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


#### error


</td>
<td type class="table-cell-type">


<code>


unknown


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The thrown value, as received from the AI client, the data process handler or the failing component.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### operation


</td>
<td type class="table-cell-type">


<code>


"render" | "generate" | "refine" | "selectDataset" | "processData" | "restore"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The operation that failed.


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


The prompt in flight when the failure happened, when there was one.


</td>
</tr>
</tbody>
</table>



