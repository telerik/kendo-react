---
title: SeriesLabelsContentArgs
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the SeriesLabelsContentArgs."
api_reference: true
type: inner_api
slug: api_charts_serieslabelscontentargs
---

# SeriesLabelsContentArgs
Represents the context for the `content` function of the series label.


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


Specifies the category name. Available for the Area, Bar, Column, Bubble, Donut, Funnel, Pyramid, Line, and Pie
series.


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


Specifies the original data item used to construct the point. If binding to an array, it will be `null`.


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
Available only for the Donut, Pie, and 100% Stacked charts.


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


Specifies the data series configuration object.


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


Specifies the value of the point. The value can be a number or object containing each bound field.


</td>
</tr>
</tbody>
</table>



