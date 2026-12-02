---
title: DatasetComponentSelection
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatasetComponentSelection."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datasetcomponentselection
---

# DatasetComponentSelection
One visualization the prompt asked for: which dataset it should be generated against, and
which component type to generate. Returned by `DatAInsightsComposerAIClient.selectComponentsAsync`.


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


#### componentType


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsComponentType]({% slug api_datainsights-composer_datainsightscomponenttype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The component type to generate for this selection.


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


Key of the dataset (from `datasets`) this visualization renders against.


</td>
</tr>
</tbody>
</table>



