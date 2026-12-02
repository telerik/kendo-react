---
title: LegendItemVisualArgs
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the LegendItemVisualArgs."
api_reference: true
type: inner_api
slug: api_charts_legenditemvisualargs
---

# LegendItemVisualArgs
Represents the context for the legend item `visual` function.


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


#### active


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Indicates if the legend item is active.
Depends on whether the associated point or series is visible.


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


Specifies the options of the legend item.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### pointIndex


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the index of the point in the series.
Available for the Donut, Pie, and Funnel series.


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


Specifies the item series.


</td>
</tr>
</tbody>
</table>



