---
title: CreateDefaultAIClientOptions
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the CreateDefaultAIClientOptions."
api_reference: true
type: inner_api
slug: api_datainsights-composer_createdefaultaiclientoptions
---

# CreateDefaultAIClientOptions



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


Model/deployment name to request; the transport decides its own default when omitted.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### transformSystemPrompt?


</td>
<td type class="table-cell-type">


<code>


(systemPrompt: string) => string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Called with the fully-built system prompt right before every request (generate, refine,
and dataset/component selection alike) — return the prompt to actually send, e.g. the
input unchanged, with extra rules appended, or fully replaced. Omit to use the built-in
prompts as-is, which remains the default behavior.


</td>
</tr>
</tbody>
</table>



