---
title: DatAInsightsComposerAIResponse
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerAIResponse."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerairesponse
---

# DatAInsightsComposerAIResponse
The AI service always returns this wrapper — never a bare `DatAInsightsConfig`. This is
what makes the Clarification and Unsupported UX states possible without exceptions.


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


#### configs?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsConfig]({% slug api_datainsights-composer_datainsightsconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


One or more configs to render together, populated only when `responseType === 'Config'`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### declined?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Set on an `'Unsupported'` response when the AI refused the request (for example, a content
filter). The composer then shows its own localized "declined" message instead of `message`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### message?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Populated when `responseType` is `'Clarification'` or `'Unsupported'`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### responseType


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsComposerAIResponseType]({% slug api_datainsights-composer_datainsightscomposerairesponsetype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
</tbody>
</table>



