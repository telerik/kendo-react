---
title: DatAInsightsComposerAIPromptResponse
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerAIPromptResponse."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposeraipromptresponse
---

# DatAInsightsComposerAIPromptResponse
The raw reply to a `DatAInsightsComposerAIPromptRequest`.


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


#### content?


</td>
<td type class="table-cell-type">


<code>


"null" | string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The model's JSON reply as a string (parsed by the caller); omit on a refusal.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### finishReason?


</td>
<td type class="table-cell-type">


<code>


"null" | string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


e.g. `'content_filter'` — an alternate way some providers signal a refusal.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### refusal?


</td>
<td type class="table-cell-type">


<code>


"null" | string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Set when the provider refused the request (e.g. a content-filter decline).


</td>
</tr>
</tbody>
</table>



