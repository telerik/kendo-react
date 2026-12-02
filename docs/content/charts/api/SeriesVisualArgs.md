---
title: SeriesVisualArgs
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the SeriesVisualArgs."
api_reference: true
type: inner_api
slug: api_charts_seriesvisualargs
---

# SeriesVisualArgs
Represents the context for the `visual` function of the series point.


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


#### category


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the category of the point.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### center?


</td>
<td type class="table-cell-type">


<code>


Point


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the center point of the segment. Available for the Donut and Pie series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### createVisual


</td>
<td type class="table-cell-type">


<code>


() => Element


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies a function that gets the default visual.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dataItem


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Provides the data item associated with the point.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### endAngle?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the end angle of the segment. Available for the Donut and Pie series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### innerRadius?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the inner radius of the segment. Available for the Donut and Pie series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### options


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the options for the point.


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


Specifies the point value represented as a percentage.
Available only for the Donut, Pie, and 100% stacked charts.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### points?


</td>
<td type class="table-cell-type">


<code>


Point[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the segment points. Available for the Donut and Pie series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### radius?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the segment radius. Available for the Donut and Pie series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### rect


</td>
<td type class="table-cell-type">


<code>


Rect


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the rectangle that defines the normal position of the visual.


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


Specifies the sum of point values from the last `"runningTotal"` summary point onwards.
Available for the Waterfall series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### sender


</td>
<td type class="table-cell-type">


<code>


[Chart]({% slug api_charts_chart %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the instance of the Chart component.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### series


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the series to which the point belongs.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### startAngle?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the start angle of the segment. Available for the Donut and Pie series.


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


Specifies the sum of all previous series values.
Available for the Waterfall series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### value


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
</tbody>
</table>



