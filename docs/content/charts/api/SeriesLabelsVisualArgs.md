---
title: SeriesLabelsVisualArgs
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the SeriesLabelsVisualArgs."
api_reference: true
type: inner_api
slug: api_charts_serieslabelsvisualargs
---

# SeriesLabelsVisualArgs
Represents the context for the `visual` function of the series label.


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


Specifies the data item associated with the point.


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


Specifies the options of the label.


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


Specifies the point series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### stackValue?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the cumulative point value on the stack.
Available only for the stackable series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### text


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the text of the label.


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


Specifies the value of the point.


</td>
</tr>
</tbody>
</table>



