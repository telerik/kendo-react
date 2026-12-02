---
title: DatAInsightsComposerAIPromptRequest
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerAIPromptRequest."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposeraipromptrequest
---

# DatAInsightsComposerAIPromptRequest
One AI request: a system + user prompt, optionally scoped to a model/deployment and a
JSON Schema for structured-outputs-capable backends. Everything a transport needs to talk
to a completion-style endpoint, with no assumption about which provider answers it.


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


#### model?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Model/deployment name; the transport decides its own default when omitted.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### responseSchema?


</td>
<td type class="table-cell-type">


<code>


unknown


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


JSON Schema payload requesting structured output; safe to ignore if unsupported.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### signal?


</td>
<td type class="table-cell-type">


<code>


AbortSignal


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
<tr>
<td class="table-cell-name">


#### systemPrompt


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
<tr>
<td class="table-cell-name">


#### userPrompt


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
</tbody>
</table>



