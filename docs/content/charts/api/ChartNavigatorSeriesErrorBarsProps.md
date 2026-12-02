---
title: ChartNavigatorSeriesErrorBarsProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartNavigatorSeriesErrorBarsProps."
api_reference: true
type: inner_api
slug: api_charts_chartnavigatorserieserrorbarsprops
---

# ChartNavigatorSeriesErrorBarsProps
Represents the props of the KendoReact ChartNavigatorSeriesErrorBars component.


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


Specifies the color of the error bars. Accepts a valid CSS color string, including HEX and RGB.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### endCaps?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


If set to `false`, the caps of the error bars are not displayed. By default, the caps are visible.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### line?


</td>
<td type class="table-cell-type">


<code>


[ErrorBarLine]({% slug api_charts_errorbarline %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the error bars line options.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### value?


</td>
<td type class="table-cell-type">


<code>


string | number | [number, number] | (e: ErrorBarsValueArgs) => [number, number]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the error bars value.
Supports the value option when [`series.type`]({% slug api_charts_series %}#type) is set to `"bar"`, `"column"`, `"line"`, or `"area"`.

Supports the following value types:

- `"stderr"`&mdash;The standard error of the series values will be used to calculate the point low and
high values.
- `"stddev(n)"`&mdash;The standard deviation of the series values will be used to calculate the point low
and high values. Between the parentheses, a number can be specified that will be multiplied by the
calculated standard deviation.
- `"percentage(n)"`&mdash;A percentage of the point value.
- A number that will be subtracted or added to the point value.
- An array that holds the low and high difference from the point value.
- A function that returns the `errorBars` point value.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### visual?


</td>
<td type class="table-cell-type">


<code>


(e: [ErrorBarsVisualArgs]({% slug api_charts_errorbarsvisualargs %})&lt;[Chart]({% slug api_charts_chart %})&gt;) => Element


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies a function for creating custom visuals for the error bars.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### xValue?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the value of the `xAxis` error bars. For a list of the supported value
types, refer to the `series.errorBars.value` option.
Supports the `xValue` option when [`series.type`]({% slug api_charts_series %}#type) is set to `"scatter"`, `"scatterLine"`, or `"bubble"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### yValue?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the value of the `yAxis` error bars. For a list of supported value types, refer
to the `series.errorBars.value` option.
Supports the `yValue` option when [`series.type`]({% slug api_charts_series %}#type) is set to `"scatter"`, `"scatterLine"`, or `"bubble"`.


</td>
</tr>
</tbody>
</table>



