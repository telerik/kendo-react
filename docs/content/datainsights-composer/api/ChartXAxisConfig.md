---
title: ChartXAxisConfig
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the ChartXAxisConfig."
api_reference: true
type: inner_api
slug: api_datainsights-composer_chartxaxisconfig
---

# ChartXAxisConfig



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


#### labels?


</td>
<td type class="table-cell-type">


<code>


[ChartAxisLabelsConfig]({% slug api_datainsights-composer_chartaxislabelsconfig %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Numeric labels; use `format: "compact"` for K/M/B/T abbreviations.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### majorUnit?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
<tr>
<td class="table-cell-name">


#### max?


</td>
<td type class="table-cell-type">


<code>


string | number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
<tr>
<td class="table-cell-name">


#### min?


</td>
<td type class="table-cell-type">


<code>


string | number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
<tr>
<td class="table-cell-name">


#### name?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Unique name series use to bind to this axis; required on every axis after the first.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### title?


</td>
<td type class="table-cell-type">


<code>


[ChartAxisTitleConfig]({% slug api_datainsights-composer_chartaxistitleconfig %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
<tr>
<td class="table-cell-name">


#### type?


</td>
<td type class="table-cell-type">


<code>


"date" | "log" | "numeric"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Scale of the axis; defaults to `'numeric'`.


</td>
</tr>
</tbody>
</table>



