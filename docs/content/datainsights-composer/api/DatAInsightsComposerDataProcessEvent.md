---
title: DatAInsightsComposerDataProcessEvent
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerDataProcessEvent."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerdataprocessevent
---

# DatAInsightsComposerDataProcessEvent
Event args passed to `onDataProcess` for each Grid, Chart or Gauge config, so the host can process
the dataset's rows itself instead of using the built-in filter, sort and row limit.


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


"Grid" | "Chart" | "Gauge"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The type of component the rows are prepared for; mirrors `config.componentType`.


</td>
</tr>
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


The config the rows are prepared for.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dataset


</td>
<td type class="table-cell-type">


<code>


[DatasetDescriptor]({% slug api_datainsights-composer_datasetdescriptor %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The dataset the config reads from, with its fields and the rows the host supplied.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### signal


</td>
<td type class="table-cell-type">


<code>


AbortSignal


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Aborted when the config is replaced or removed before the result is used.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### state?


</td>
<td type class="table-cell-type">


<code>


State


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The config's `dataset` filter, sort and row limit as a KendoReact data query state, so it can be
passed to `process()` or translated into a server query. `undefined` for a Gauge.


</td>
</tr>
</tbody>
</table>



