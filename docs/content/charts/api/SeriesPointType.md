---
title: SeriesPointType
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the SeriesPointType."
api_reference: true
type: inner_api
slug: api_charts_seriespointtype
---

# SeriesPointType
Represents a series point in the Chart.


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


#### category?


</td>
<td type class="table-cell-type">


<code>


string | number | Date


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the category value of the point. Available for Categorical points such as Bar and Line series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dataItem?


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the `dataItem` associated with the point.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### index?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the index of the point in the series. Available for Categorical and Funnel charts.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### marker?


</td>
<td type class="table-cell-type">


<code>


SeriesPointMarker


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the marker associated with the point, if any. Available only for Line and ScatterLine series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### max?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the maximum value for the series. Available for the Heatmap series points.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### min?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the minimum value for the series. Available for the Heatmap series points.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### options?


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the options for the point.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### percentage?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the value of the point as a percentage. Available for Donut, Pie, and 100% Stacked Chart points.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### runningTotal?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the sum of point values since the last `"runningTotal"` summary point. Available for the Waterfall series points.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### total?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the sum of all previous series values. Available for the Waterfall series points.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### value?


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Represents the value of the point.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### visual?


</td>
<td type class="table-cell-type">


<code>


Element


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Provides the Drawing element used to draw the point.


</td>
</tr>
</tbody>
</table>



