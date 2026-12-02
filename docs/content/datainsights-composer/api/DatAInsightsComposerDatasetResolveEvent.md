---
title: DatAInsightsComposerDatasetResolveEvent
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerDatasetResolveEvent."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerdatasetresolveevent
---

# DatAInsightsComposerDatasetResolveEvent
Event args raised when AI selection resolves a dataset for an instance that had none bound.
The host is expected to set the active `datasetId` and provide its rows through `datasets`.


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


The `DatasetDescriptor.id` that was resolved.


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


The prompt whose dataset selection was resolved.


</td>
</tr>
</tbody>
</table>



