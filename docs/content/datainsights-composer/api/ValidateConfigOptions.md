---
title: ValidateConfigOptions
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the ValidateConfigOptions."
api_reference: true
type: inner_api
slug: api_datainsights-composer_validateconfigoptions
---

# ValidateConfigOptions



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


Rejects other chart types.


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


Rejects other component types. Gauge types in the list restrict `'Gauge'` to those types.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### fields


</td>
<td type class="table-cell-type">


<code>


[FieldDescriptor]({% slug api_datainsights-composer_fielddescriptor %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fields of the currently bound dataset.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### previousComponentType?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsComponentType]({% slug api_datainsights-composer_datainsightscomponenttype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Locks `config.componentType` to this value, failing with `componentTypeChanged` on a
mismatch. Set only when refining a single config whose component type must stay the same.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### rows?


</td>
<td type class="table-cell-type">


<code>


object[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Current rows, for the cardinality guard. Omit for remote data.


</td>
</tr>
</tbody>
</table>



