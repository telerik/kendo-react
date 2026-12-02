---
title: DatAInsightsComposerAIRequestOptions
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerAIRequestOptions."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerairequestoptions
---

# DatAInsightsComposerAIRequestOptions
Per-request options passed to every `DatAInsightsComposerAIClient` call.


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


#### allowedChartTypes?


</td>
<td type class="table-cell-type">


<code>


[ChartType]({% slug api_datainsights-composer_charttype %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Chart types the client should restrict itself to. Steering only, as above.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### allowedComponentTypes?


</td>
<td type class="table-cell-type">


<code>


[AllowedComponentType]({% slug api_datainsights-composer_allowedcomponenttype %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Component types the client should restrict itself to. Steering only: the composer sets it
when it narrows a request to one type, and does not enforce it on the response.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### datasetDescription?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The `description` of the dataset the request is generated or refined against, when it has one.
Set on `generateAsync` and `refineAsync` calls only; the default client adds it to the prompt.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### omitConfigProperties?


</td>
<td type class="table-cell-type">


<code>


"legend" | "sortable" | "tooltip" | "filterMode" | "groupable"[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Config properties the host fixes itself, so the AI need not produce them. The default client
leaves them out of the response schema and prompt; a custom client may ignore them.
Set on every request when the host passes `configSettings` that turn an option off.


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


Aborted when the request is superseded, cancelled by the user, or the component unmounts.


</td>
</tr>
</tbody>
</table>



