---
title: ChartNavigatorSeriesItemProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartNavigatorSeriesItemProps."
api_reference: true
type: inner_api
slug: api_charts_chartnavigatorseriesitemprops
---

# ChartNavigatorSeriesItemProps
Represents the props of the KendoReact ChartNavigatorSeriesItem component.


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


#### aggregate?


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the aggregate function for the date series.
Apply this function when a category (year, month, or other) contains two or more points.
The Chart displays the return value of the function instead of the individual points.
This option is supported for Categorical Chart axis only.

Aggregate functions support the following values:
- `"avg"`&mdash;Calculates the average of all values for the date period.
- `"count"`&mdash;Counts the number of values for the date period.
- `"max"`&mdash;Finds the highest value for the date period.
- `"min"`&mdash;Finds the lowest value for the date period.
- `"sum"`&mdash;Sums all values for the date period. Uses `0` when no data points are defined.
- `"sumOrNull"`&mdash;Sums all values for the date period. Uses `null` when no data points are
defined.
- `"first"`&mdash;Uses the first value.
- function (values, series, dataItems, category)&mdash;A user-defined aggregate function that returns a single
value or a data item.
- object (compound aggregate)&mdash;Applies to the Candlestick, Box Plot, and OHLC series.
Sets the aggregate for each data item field.


</td>
</tr>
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


Determines whether the Chart automatically scales down to fit the content area.
Applicable for the Pie and Donut series.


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


Specifies the name of the value axis.
This option is supported for Scatter plots. For more information on Scatter plots, refer to
[`xAxis`]({% slug api_charts_xaxis %}) and [`yAxis`]({% slug api_charts_yaxis %}).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### border?


</td>
<td type class="table-cell-type">


<code>


[Border]({% slug api_charts_border %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the border of the Chart series.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to
`"bar"`, `"column"`, `"donut"`, `"pie"`, `"bubble"`, `"boxPlot"`, `"candlestick"`, or `"ohlc"`.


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


Specifies the name of the category axis that the series uses.
If you do not specify a [`categoryAxis`]({% slug api_charts_categoryaxis %}), the Chart uses the first axis.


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


Specifies the data item field which contains the category name or date.
When the category is a date, renders the points in chronological order.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### children?


</td>
<td type class="table-cell-type">


<code>


React.ReactNode


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


React child components that can be used to configure nested chart series components.

Supported child components include components for configuring series-specific properties
such as error bars, extremes, highlights, labels, markers, notes, outliers, and tooltips.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### closeField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data field that contains the `close` value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"candlestick"` or `"ohlc"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### color?


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the series base color.

Accepts CSS color string (including HEX and RGB) and function (point). The function, which is user-defined and evaluated for each point, assumes the default series color when it returns `undefined`.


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


Specifies the data item field which contains the series color.
This option is supported when [`series.type`]({% slug api_charts_series %}#type)
is set to `"bar"`, `"column"`, `"rangeBar"`, `"rangeColumn"`, `"bubble"`, `"donut"`, `"pie"`, `"candlestick"`,
`"ohlc"`, or `"waterfall"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### connectors?


</td>
<td type class="table-cell-type">


<code>


[LabelConnectors]({% slug api_charts_labelconnectors %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the label connectors options.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"donut"` or `"pie"` and
[`series.labels.visible`]({% slug api_charts_serieslabels %}#visible) is set to `true`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### currentField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the current value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bullet"` or `"verticalBullet"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dashType?


</td>
<td type class="table-cell-type">


<code>


[DashType]({% slug api_charts_dashtype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the dash type of line Chart.
Use this option only when the [`series.type`]({% slug api_charts_series %}#type) option is set to `"line"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### data?


</td>
<td type class="table-cell-type">


<code>


any[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the array of data items which represent the series data.

You can set it to:
- Array of objects. Each point is bound to the field specified through the [`series.field`]({% slug api_charts_series %}#field) option.
- Array of numbers. Supported when the [`series.type`]({% slug api_charts_series %}#type) option is set to `"area"`, `"bar"`, `"column"`, `"donut"`, `"pie"`, `"line"`, or `"waterfall"`.
- Array of arrays of numbers. Supported when the [`series.type`]({% slug api_charts_series %}#type) option is set to `"bubble"`, `"scatter"`, `"scatterLine"`, `"ohlc"`, `"polar"`, `"rangeBar"`, or `"rangeArea"`.

Bubble series need arrays of three values&mdash;X value, Y value, and Size value&mdash;for example, `[1, 1, 10]`.

Scatter and ScatterLine series need arrays of two values&mdash;X value and Y value.

OHLC and Candlestick series need arrays of four values&mdash;open, high, low, and close.

RangeBar and RangeArea series need arrays of two values&mdash;the from and to value.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### downColor?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the series color when the open value is greater than the close value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"candlestick"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### downColorField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data field which contains the color that applies when the `open` value is greater than the `close` value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"candlestick"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### drilldownField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data field which contains the value to use to drill down into detailed data for the point.
See [Drill Down](https://www.telerik.com/kendo-react-ui/components/charts/drill-down) example.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dynamicHeight?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Determines whether the segments have the same height.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"funnel"` or `"pyramid"`.
Setting it to `false` makes all segments have the same height.
Setting it to `true` bases the height of each segment on its value.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dynamicSlope?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"funnel"`.
Setting it to `true` makes the ratio of the bases of each segment calculate based on the ratio of
`currentDataItem.value`/`nextDataItem.value`.
Charts always create the last element as a rectangle since there is no following element.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### errorBars?


</td>
<td type class="table-cell-type">


<code>


[SeriesErrorBars]({% slug api_charts_serieserrorbars %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the error bars of the Chart series.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bar"`, `"column"`, `"line"`, `"area"`,
`"scatter"`, `"scatterLine"`, or `"bubble"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### errorHighField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the [`series.errorBars`]({% slug api_charts_series %}#errorbars) high value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bar"`, `"column"`, `"line"`, or `"area"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### errorLowField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the [`series.errorBars`]({% slug api_charts_series %}#errorbars) low value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bar"`, `"column"`, `"line"`, or `"area"`.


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


Specifies the data item field which contains a Boolean value indicating whether the sector is exploded.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"donut"` or `"pie"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### extremes?


</td>
<td type class="table-cell-type">


<code>


[SeriesExtremes]({% slug api_charts_seriesextremes %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the Chart series extremes. Applies to extreme outliers.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"boxPlot"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### field?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series value.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### for?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the name of the parent series of the trendline.

This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to
"`linearTrendline`", "`exponentialTrendline`", "`logarithmicTrendline`", "`powerTrendline`", "`polynomialTrendline`" or "`movingAverageTrendline`".


</td>
</tr>
<tr>
<td class="table-cell-name">


#### fromField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series from value.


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


Specifies the distance between the categories expressed as a percentage of the bar width.
See the related spacing setting.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bar"`, `"column"`, `"candlestick"`, `"ohlc"`,
`"radarColumn"`, or `"waterfall"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### highField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data field which contains the high value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"candlestick"` or `"ohlc"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### highlight?


</td>
<td type class="table-cell-type">


<code>


[SeriesHighlight]({% slug api_charts_serieshighlight %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the Chart series highlight.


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


Specifies the diameter of the donut hole in pixels.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"donut"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### labels?


</td>
<td type class="table-cell-type">


<code>


[SeriesLabels]({% slug api_charts_serieslabels %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the Chart series label.
Displays the series labels when the [`series.labels.visible`]({% slug api_charts_serieslabels %}#visible) option is set to `true`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### legendItem?


</td>
<td type class="table-cell-type">


<code>


[LegendItem]({% slug api_charts_legenditem %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the Chart legend item.
Inherits the Legend item type and markers from the series by default.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### line?


</td>
<td type class="table-cell-type">


<code>


[SeriesLine]({% slug api_charts_seriesline %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the Chart line configuration options.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"area"`, `"candlestick"`, `"ohlc"`, or
`"waterfall"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### lowerField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series lower value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"boxPlot"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### lowField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data field containing the low value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"candlestick"` or `"ohlc"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### margin?


</td>
<td type class="table-cell-type">


<code>


number | [Margin]({% slug api_charts_margin %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the margin around each donut series (ring). A numeric value sets all margins.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### markers?


</td>
<td type class="table-cell-type">


<code>


[SeriesMarkers]({% slug api_charts_seriesmarkers %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the Chart series marker.
Displays the series labels when the [`series.markers.visible`]({% slug api_charts_seriesmarkers %}#visible) option is set to `true`.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"area"`, `"rangeArea"`, `"line"`, `"scatter"`, `"scatterLine"`,
`"radarLine"`, `"radarArea"`, `"polarLine"`, `"polarScatter"`, or `"polarArea"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### maxSize?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the maximum size of the Chart bubble series marker.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### mean?


</td>
<td type class="table-cell-type">


<code>


SeriesMedian


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the mean value indicator (line) for Box Plot series.
This option is not supported by other series types.
See [Box Plot Series](https://www.telerik.com/kendo-react-ui/components/charts/series-types/box-plot) example.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### meanField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series mean value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"boxPlot"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### median?


</td>
<td type class="table-cell-type">


<code>


SeriesMedian


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the median value indicator (line) for Box Plot series.
This option is not supported by other series types.
See [Box Plot Series](https://www.telerik.com/kendo-react-ui/components/charts/series-types/box-plot) example.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### medianField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series median value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"boxPlot"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### minSize?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the minimum size of the Chart bubble series marker.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### missingValues?


</td>
<td type class="table-cell-type">


<code>


"gap" | "interpolate" | "zero"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the behavior for handling missing values.
This option is available when [`series.type`]({% slug api_charts_series %}#type) is set to `"area"`, `"rangeArea"`, `"line"`, `"scatterLine"`,
`"radarLine"`, `"radarArea"`, `"polarLine"`, or `"polarArea"`.

Supports the following values:
- `"gap"`&mdash;The plot stops before the missing point and continues after it.
- `"interpolate"`&mdash;Interpolates the value from neighboring points. Represents the default value for all series except for the `"area"` and stacked series. Area and stacked series default to `"zero"`.
- `"zero"`&mdash;Assumes the value to be zero.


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


Specifies the name of the Chart series which is visible in the legend.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### neckRatio?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the top-base/bottom-base ratio of the whole Funnel Chart. If the `neckRatio` is set to `3`,
it means the top base is three times smaller than the bottom base.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"funnel"` and `dynamicSlope` is set to `false`.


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


Specifies the color to use for the Bar, Column, or Waterfall series with negative values.
Accepts valid CSS color string, including HEX and RGB.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### negativeValues?


</td>
<td type class="table-cell-type">


<code>


[NegativeBubbleValues]({% slug api_charts_negativebubblevalues %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the options for displaying the Chart negative bubble values.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### notes?


</td>
<td type class="table-cell-type">


<code>


[SeriesNotes]({% slug api_charts_seriesnotes %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the series notes.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### noteTextField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series note text.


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


Specifies the opacity of the series. Series are opaque by default.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### openField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data field which contains the open value.
This option is available when [`series.type`]({% slug api_charts_series %}#type) is set to `"candlestick"` or `"ohlc"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### outliers?


</td>
<td type class="table-cell-type">


<code>


[SeriesOutliers]({% slug api_charts_seriesoutliers %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the Chart series outliers. Applies to mild outliers.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"boxPlot"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### outliersField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series outliers value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"boxPlot"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### overlay?


</td>
<td type class="table-cell-type">


<code>


[Overlay]({% slug api_charts_overlay %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the overlay options of the Chart series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### padding?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the padding around the Chart (equal on all sides).
This option is available when [`series.type`]({% slug api_charts_series %}#type) is set to `"donut"` or `"pie"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### pattern?


</td>
<td type class="table-cell-type">


<code>


[SeriesPattern]({% slug api_charts_seriespattern %}) | (point: any) => [SeriesPattern]({% slug api_charts_seriespattern %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration options of the series pattern.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### patternField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series pattern.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"pie"`, `"donut"`, `"funnel"`, `"heatmap"`, or `"pyramid"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### q1Field?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series `q1` value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"boxPlot"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### q3Field?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series `q3` value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"boxPlot"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### segmentSpacing?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the space in pixels between the different segments of the Funnel or Pyramid Chart.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"funnel"` or `"pyramid"`.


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


Specifies the radius of the Chart Donut series in pixels. When not set, Charts split the available space evenly
between the series.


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


Specifies the data field which contains the bubble size value.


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


Specifies the distance between series points within a category expressed as a percentage of the bar width.
See the related `gap` setting.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bar"`, `"column"`, `"candlestick"`, `"ohlc"`, or
`"radarColumn"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### stack?


</td>
<td type class="table-cell-type">


<code>


string | boolean | [SeriesStack]({% slug api_charts_seriesstack %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Determines whether the series stacks.
Interprets a string value as [`series.stack.group`]({% slug api_charts_seriesstack %}#group).

This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bar"`, `"column"`, `"line"`, `"area"`,
`"verticalLine"`, `"verticalArea"`, `"radarLine"`, `"radarArea"`, and `"radarColumn"`.
If not overridden, inherits the stack settings of the first series as a default value for the rest of the series.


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


Specifies the start angle (in degrees) of the first Donut or Pie segment.
Increases clockwise with zero to the left. You can use negative values.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### style?


</td>
<td type class="table-cell-type">


<code>


[LineStyle]({% slug api_charts_linestyle %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the style options for the series.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to
`"line"`, `"scatterLine"`, `"radarLine"`, or `"polarLine"`.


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


Specifies the data item field which contains the summary type for the Waterfall series.
Discards the value (if any) of a data item marked as a summary point.

Summary columns are optional and take one of two types:

`"runningTotal"`&mdash;Displays the sum of all items since the last `"runningTotal"` point.
`"total"`&mdash;Displays the sum of all previous items.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### target?


</td>
<td type class="table-cell-type">


<code>


[BulletTarget]({% slug api_charts_bullettarget %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration options of the target.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bullet"` or `"verticalBullet"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### toField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series to value.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### tooltip?


</td>
<td type class="table-cell-type">


<code>


[SeriesTooltip]({% slug api_charts_seriestooltip %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration options of the Chart series tooltip.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### trendline?


</td>
<td type class="table-cell-type">


<code>


[SeriesTrendline]({% slug api_charts_seriestrendline %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the trendline configuration options.

This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to
"`linearTrendline`", "`exponentialTrendline`", "`logarithmicTrendline`", "`powerTrendline`", "`polynomialTrendline`" or "`movingAverageTrendline`".


</td>
</tr>
<tr>
<td class="table-cell-name">


#### type?


</td>
<td type class="table-cell-type">


<code>


[SeriesType]({% slug api_charts_seriestype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the type of the series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### upperField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the series upper value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"boxPlot"`.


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


Specifies the visible property of a Chart series.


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


Determines whether to show the point category (for Funnel, Pyramid, Donut, and Pie series)
or the series name (for other available series types) in the legend.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### visibleInLegendField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which indicates whether to show the point category name in the legend.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"funnel"`, `"pyramid"`, `"donut"`, or `"pie"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### visual?


</td>
<td type class="table-cell-type">


<code>


(e: [SeriesVisualArgs]({% slug api_charts_seriesvisualargs %})&lt;[Chart]({% slug api_charts_chart %})&gt;) => Element


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies a function that creates a custom visual for the points. Applicable for the Bar, Column,
Pie, Donut, Funnel, Pyramid, Range Bar, Range Column, Line, ScatterLine, and Waterfall series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### whiskers?


</td>
<td type class="table-cell-type">


<code>


SeriesWhiskers


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the whiskers for the Chart series.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"boxPlot"`.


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


Specifies the line width.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"line"`, `"scatterLine"`, `"radarLine"`, or
`"polarLine"`.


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


Specifies the name of the X axis.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bubble"`, `"scatter"`, `"scatterLine"`, or `"polar"` series.
For the Polar series, Charts express the [`xAxis`]({% slug api_charts_xaxis %}) range in degrees.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### xErrorHighField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the [`series.errorBars`]({% slug api_charts_series %}#errorbars) xAxis high value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"scatter"`, `"scatterLine"`, or
`"bubble"`.

See [Error Bars](https://www.telerik.com/kendo-react-ui/components/charts/chart/elements/error-bars#toc-scatter-charts) example.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### xErrorLowField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the [`series.errorBars`]({% slug api_charts_series %}#errorbars) xAxis low value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"scatter"`, `"scatterLine"`, or
`"bubble"`.

See [Error Bars](https://www.telerik.com/kendo-react-ui/components/charts/chart/elements/error-bars#toc-scatter-charts) example.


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


Specifies the data item field containing the x value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bubble"`, `"scatter"`, `"scatterLine"`, or
`"polar"` series.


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


Specifies the name of the Y axis to use.
Available for the Bubble, Scatter, Scatter Line, and Polar series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### yErrorHighField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the [`series.errorBars`]({% slug api_charts_series %}#errorbars) yAxis high value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"scatter"`, `"scatterLine"`, or
`"bubble"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### yErrorLowField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the data item field which contains the [`series.errorBars`]({% slug api_charts_series %}#errorbars) yAxis low value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"scatter"`, `"scatterLine"`, or
`"bubble"`.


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


Specifies the data item field containing the y value.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bubble"`, `"scatter"`, or `"scatterLine"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### zIndex?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies an optional Z-index that changes the default stacking order of series.
Series with the highest Z-index appear on top.
Series with no Z-index use the default stacking order based on the series type.
For example, Line series appear on top with the Bar and Area following after.


</td>
</tr>
</tbody>
</table>



