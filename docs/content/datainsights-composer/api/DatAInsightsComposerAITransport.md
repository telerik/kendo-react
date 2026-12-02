---
title: DatAInsightsComposerAITransport
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerAITransport."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposeraitransport
---

# DatAInsightsComposerAITransport
The one thing a consumer must supply: how to actually send a prompt somewhere and get JSON
back. Holds no opinion about the AI provider, transport (fetch/proxy/SDK), or credentials —
those live entirely in the consumer's own implementation (e.g. a `fetch` call to a backend
proxy that holds the real provider credentials).



## Methods

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### sendPromptAsync


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


request


</td>
<td type>


<code>


[DatAInsightsComposerAIPromptRequest]({% slug api_datainsights-composer_datainsightscomposeraipromptrequest %})


</code>


</td>
<td>





</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


Promise&lt;[DatAInsightsComposerAIPromptResponse]({% slug api_datainsights-composer_datainsightscomposeraipromptresponse %})&gt;


</code>


</td>
<td>





</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>



