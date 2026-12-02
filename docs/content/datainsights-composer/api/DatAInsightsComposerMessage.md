---
title: DatAInsightsComposerMessage
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerMessage."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposermessage
---

# DatAInsightsComposerMessage
A message the host shows in place of the component's own, for a host-driven request.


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


#### text


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The text shown to the user.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### type


</td>
<td type class="table-cell-type">


<code>


"error" | "clarification" | "unsupported"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


`'error'` for a failure, `'unsupported'` for a request the AI declined, and
`'clarification'` when more information is needed from the user.


</td>
</tr>
</tbody>
</table>



