---
title: FollowUpCurrentSelection
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the FollowUpCurrentSelection."
api_reference: true
type: inner_api
slug: api_datainsights-composer_followupcurrentselection
---

# FollowUpCurrentSelection
The report a follow-up prompt is refining, as passed to `selectFollowUpAsync`.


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


#### config


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsConfig]({% slug api_datainsights-composer_datainsightsconfig %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The config on screen. Treat it as untrusted data: it may come from storage or an earlier AI response.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### datasetId


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The `id` of the dataset the current config renders against.


</td>
</tr>
</tbody>
</table>



