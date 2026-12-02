---
title: DatAInsightsComposerPromptSubmitEvent
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerPromptSubmitEvent."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerpromptsubmitevent
---

# DatAInsightsComposerPromptSubmitEvent
Event args raised whenever a prompt is submitted, for both the initial generate and
subsequent refines.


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


#### clarifiesPrompt?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The original request, set when this prompt answers a clarification message; absent otherwise.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### hasDataset


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


`false` when the component has no dataset bound yet, so the host must supply one.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### isRefine


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


`true` when the submit refines an existing config rather than generating a new one.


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


The submitted prompt text.


</td>
</tr>
</tbody>
</table>



