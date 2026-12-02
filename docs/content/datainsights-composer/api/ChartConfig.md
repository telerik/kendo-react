---
title: ChartConfig
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the ChartConfig."
api_reference: true
type: inner_api
slug: api_datainsights-composer_chartconfig
---

# ChartConfig
Chart-specific visualization configuration.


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


#### categoryAxes?


</td>
<td type class="table-cell-type">


<code>


[ChartCategoryAxisConfig]({% slug api_datainsights-composer_chartcategoryaxisconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Category axes. Series pick one by `categoryAxis`; unbound series use the first.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### categoryDateGrouping?


</td>
<td type class="table-cell-type">


<code>


[ChartDateGrouping]({% slug api_datainsights-composer_chartdategrouping %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Buckets the values of a date `categoryField` into years, quarters or months, so each bucket is
one category and the series are aggregated per bucket (summing unless `dataset.aggregates` says
otherwise). Buckets are plotted in chronological order. Omit to use the field's values as they are.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### categoryField


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The data field used for category axis values.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### chartType


</td>
<td type class="table-cell-type">


<code>


[ChartType]({% slug api_datainsights-composer_charttype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The chart type to render.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dataset?


</td>
<td type class="table-cell-type">


<code>


[DatasetConfig]({% slug api_datainsights-composer_datasetconfig %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Filter/sort/take applied to the data before rendering, plus grand-total aggregates.
A series' own aggregation (per-category reduction, e.g. sum revenue per region) is
resolved by looking up its `valueField` in `dataset.aggregates` — see `resolveAggregateFunction`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### legend?


</td>
<td type class="table-cell-type">


<code>


[ChartLegendConfig]({% slug api_datainsights-composer_chartlegendconfig %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The chart legend configuration.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### pointColors?


</td>
<td type class="table-cell-type">


<code>


[ChartPointColorConfig]({% slug api_datainsights-composer_chartpointcolorconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Colors for individual categories, e.g. one slice of a pie or one bar. Applies to chart types that
color each point (Bar, Column, Waterfall, Bubble, Pie, Donut); a series' own `colorField` takes precedence.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### renderAs?


</td>
<td type class="table-cell-type">


<code>


[ChartRenderEngine]({% slug api_datainsights-composer_chartrenderengine %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Preferred rendering engine. When unset, the chart chooses automatically.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### series


</td>
<td type class="table-cell-type">


<code>


[ChartSeriesConfig]({% slug api_datainsights-composer_chartseriesconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Series to render in the chart.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### seriesColors?


</td>
<td type class="table-cell-type">


<code>


string[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Palette applied in order to the series, or to the slices of a Pie/Donut, instead of the theme's colors.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### tooltip?


</td>
<td type class="table-cell-type">


<code>


[ChartTooltipConfig]({% slug api_datainsights-composer_charttooltipconfig %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The chart tooltip configuration.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### transitions?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


If `false`, the chart does not animate when displaying series. Default: theme-controlled.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### valueAxes?


</td>
<td type class="table-cell-type">


<code>


[ChartValueAxisConfig]({% slug api_datainsights-composer_chartvalueaxisconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Value axes. Series pick one by `axis`; unbound series use the first.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### xAxes?


</td>
<td type class="table-cell-type">


<code>


[ChartXAxisConfig]({% slug api_datainsights-composer_chartxaxisconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Numeric X axes of Scatter, ScatterLine and Bubble charts. Series pick one by `xAxis`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### yAxes?


</td>
<td type class="table-cell-type">


<code>


[ChartXAxisConfig]({% slug api_datainsights-composer_chartxaxisconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Numeric Y axes of Scatter, ScatterLine and Bubble charts. Series pick one by `yAxis`.


</td>
</tr>
</tbody>
</table>



