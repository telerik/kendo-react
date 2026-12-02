---
title: FollowUpSelectionResult
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the FollowUpSelectionResult."
api_reference: true
type: inner_api
slug: api_datainsights-composer_followupselectionresult
---

# FollowUpSelectionResult
The outcome of `DatAInsightsComposerAIClient.selectFollowUpAsync`.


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


#### componentType?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsComponentType]({% slug api_datainsights-composer_datainsightscomponenttype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Required when `intent` is `'Valid'`. The component type the follow-up should render as.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### datasetId?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Required when `intent` is `'Valid'`. Must be the `id` of one of the offered `datasets`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### intent


</td>
<td type class="table-cell-type">


<code>


"Clarification" | "Unsupported" | "Valid"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


`'Valid'` routes the follow-up to `datasetId` and `componentType`. `'Clarification'` asks the
user a question; `'Unsupported'` declines the request. Both of those keep the current report.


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


Shown to the user for `'Clarification'` and `'Unsupported'`.


</td>
</tr>
</tbody>
</table>



