---
title: ChartPaneType
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartPaneType."
api_reference: true
type: inner_api
slug: api_charts_chartpanetype
---

# ChartPaneType
An interface for the Chart panes.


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


#### chartsVisual


</td>
<td type class="table-cell-type">


<code>


Group


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The group which holds the Drawing elements of the Chart.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### visual


</td>
<td type class="table-cell-type">


<code>


Group


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The Drawing group that is used to draw the pane.


</td>
</tr>
</tbody>
</table>



## Methods

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### findAxisByName


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Returns the axis from the pane with the specified name.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


name


</td>
<td type>


<code>


string


</code>


</td>
<td>


The name of the axis.


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[ChartAxisType]({% slug api_charts_chartaxistype %})


</code>


</td>
<td>


The axis with the corresponding name.


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>



