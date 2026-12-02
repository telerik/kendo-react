---
title: ChartSeriesConfig
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the ChartSeriesConfig."
api_reference: true
type: inner_api
slug: api_datainsights-composer_chartseriesconfig
---

# ChartSeriesConfig
A single series in a chart component.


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


#### autoFit?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Scales the pie or donut to fit the chart area, so labels outside the circle stay visible (pie, donut).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### axis?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Name of the value axis (`valueAxes[].name`) the series plots against.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### categoryAxis?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Name of the category axis (`categoryAxes[].name`) the series plots against.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### categoryField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Data field for this series' categories; defaults to the chart's `categoryField`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### color?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Optional color override (CSS color string).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### colorField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Data field holding a per-point color (bar, column, pie, donut, bubble, waterfall).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### explodeField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Data field holding a boolean that pulls the slice out (pie, donut).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### gap?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Distance between categories as a fraction of the bar width (bar, column, waterfall).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### holeSize?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Diameter of the donut hole in pixels (donut).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### labels?


</td>
<td type class="table-cell-type">


<code>


[ChartSeriesLabelsConfig]({% slug api_datainsights-composer_chartserieslabelsconfig %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Data label configuration for this series. Hidden by default.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### name


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Display name for the series (shown in the legend and tooltips).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### negativeColor?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Color for negative values (bar, column, waterfall).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### opacity?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Opacity of the series, from 0 (transparent) to 1 (fully opaque). Default `1`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### size?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Ring thickness in pixels (donut).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### sizeField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Size data field for Bubble charts.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### spacing?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Distance between bars of one category as a fraction of the bar width (bar, column).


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


Angle in degrees of the first slice, increasing clockwise from the left (pie, donut).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### summaryField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Data field marking waterfall summary points: `"total"` or `"runningTotal"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### type?


</td>
<td type class="table-cell-type">


<code>


[ChartType]({% slug api_datainsights-composer_charttype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Overrides the chart's `chartType` for this series only, enabling combination
charts (e.g. a bar series and a line series sharing the same axes).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### valueField


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The data field name for series values (used by most chart types).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### visible?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether this series is visible on the chart. Default `true`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### visibleInLegend?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether this series appears in the legend. Default `true`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### width?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Line width in pixels (line, area, scatter line); `line.width` takes precedence.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### xAxis?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Name of the X axis (`xAxes[].name`) for Scatter, ScatterLine and Bubble series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### xField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


X-axis data field for Scatter, ScatterLine and Bubble charts.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### yAxis?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Name of the Y axis (`yAxes[].name`) for Scatter, ScatterLine and Bubble series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### yField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Y-axis data field for Scatter, ScatterLine and Bubble charts.


</td>
</tr>
</tbody>
</table>



