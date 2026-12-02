---
title: DatasetConfig
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatasetConfig."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datasetconfig
---

# DatasetConfig
Shared data-processing config nested on Grid/Chart component configs: filter, sort,
row-limit ("top N"), and grand-total aggregates applied to the data before rendering.
Not supported on Gauge — a Gauge renders a single aggregated value, so it has no per-row
data to filter, sort, or limit, and reduces itself via its own `aggregate` field instead.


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


#### aggregates?


</td>
<td type class="table-cell-type">


<code>


[DatasetAggregateDescriptor]({% slug api_datainsights-composer_datasetaggregatedescriptor %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Grand-total aggregates computed over the filtered/sorted rows, independent of any
grouping (e.g. a Grid's own `groupDescriptors`, which have their own per-group
aggregates and are unrelated to this list).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### filter?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsFilterNode]({% slug api_datainsights-composer_datainsightsfilternode %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Filter applied to the data before rendering.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### sort?


</td>
<td type class="table-cell-type">


<code>


[DatasetSortDescriptor]({% slug api_datainsights-composer_datasetsortdescriptor %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sort applied to the data before rendering.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### take?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Keeps only the first N rows after filter/sort ("top N", "bottom N", ...).


</td>
</tr>
</tbody>
</table>



