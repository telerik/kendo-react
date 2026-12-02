---
title: ChartCategoryAxisItemProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartCategoryAxisItemProps."
api_reference: true
type: inner_api
slug: api_charts_chartcategoryaxisitemprops
---

# ChartCategoryAxisItemProps
Represents the props of the KendoReact ChartCategoryAxisItem component ([see example](https://www.telerik.com/kendo-react-ui/components/charts/chart/elements/axes#toc-categorical-chart-axes)).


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


#### autoBaseUnitSteps?


</td>
<td type class="table-cell-type">


<code>


[AutoBaseUnitSteps]({% slug api_charts_autobaseunitsteps %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the time-interval steps when [`baseUnit`](#baseunit) is set to `"fit"` or `"auto"`.
The axis tries to divide the active period into the smallest possible units that yield [`maxDateGroups`](#maxdategroups) or less discrete intervals.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### axisCrossingValue?


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the category index or date at which the first value axis crosses this axis.
Use an array to set the category indices or dates at which the value axes cross the category axis. To denote the far end of the axis, set an index greater than or equal to the number of categories.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### background?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the background color of the axis.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### baseUnit?


</td>
<td type class="table-cell-type">


<code>


[CategoryBaseUnit]({% slug api_charts_categorybaseunit %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the base time interval for the date axis.
The default base unit is automatically determined by the minimum difference between subsequent categories.
Use `"fit"` to set a base unit and [`baseUnitStep`](#baseunitstep) so the total number of categories does not exceed [`maxDateGroups`](#maxdategroups).
Series data is aggregated for the specified base unit by using the [`series.aggregate`]({% slug api_charts_series %}#aggregate) function.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### baseUnitStep?


</td>
<td type class="table-cell-type">


<code>


number | "auto"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the step (interval) between categories in base units.
Use `"auto"` to set the step so the total number of categories does not exceed [`maxDateGroups`](#maxdategroups). This option is ignored if [`baseUnit`](#baseunit) is set to `"fit"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### categories?


</td>
<td type class="table-cell-type">


<code>


any[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the category names.
The Chart creates a category for every item of the array.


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


Sets the color to apply to all axis elements.
Accepts a valid CSS color string, including HEX and RGB and can be overridden by [`labels.color`](#labels) and [`line.color`](#line).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### crosshair?


</td>
<td type class="table-cell-type">


<code>


[CategoryAxisCrosshair]({% slug api_charts_categoryaxiscrosshair %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the crosshair options.
The crosshair is displayed when the [`categoryAxis.crosshair.visible`]({% slug api_charts_categoryaxiscrosshair %}#visible) option is set to `true`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### highlight?


</td>
<td type class="table-cell-type">


<code>


CategoryAxisHighlight


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the highlight options of the category axis.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### justified?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Determines if the Chart positions categories and series points on major ticks.
This removes the empty space before and after the series. The default value is `false` except for `"area"`, `"verticalArea"`, `"rangeArea"`, and `"verticalRangeArea"`. This option is ignored if series `type` is set to `"bar"`, `"column"`, `"boxPlot"`, `"ohlc"`, `"candlestick"`, or `"waterfall"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### labels?


</td>
<td type class="table-cell-type">


<code>


[CategoryAxisLabels]({% slug api_charts_categoryaxislabels %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the axis labels.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### line?


</td>
<td type class="table-cell-type">


<code>


[AxisLine]({% slug api_charts_axisline %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the axis lines.
Also affects the major and minor ticks, but not the grid lines.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### majorGridLines?


</td>
<td type class="table-cell-type">


<code>


[GridLines]({% slug api_charts_gridlines %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the major grid lines.
These are the lines that are an extension of the major ticks through the body of the Chart.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### majorTicks?


</td>
<td type class="table-cell-type">


<code>


[AxisTicks]({% slug api_charts_axisticks %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the category axis major ticks.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### max?


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the last date displayed on a date category axis or the index of the last category displayed on a category axis.
By default, the max value is the same as the last category. This is often used in combination with [`min`](#min) and [`roundToBaseUnit`](#roundtobaseunit) to set up a fixed date range.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### maxDateGroups?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the maximum number of groups (categories) to display when [`baseUnit`](#baseunit) is set to `"fit"` or [`baseUnitStep`](#baseunitstep) is set to `"auto"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### maxDivisions?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the maximum number of ticks and labels to display.
Applicable for date category axis.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### min?


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the first date displayed on a date category axis or the index of the first category displayed on a category axis.
By default, the min value is the same as the first category. This is often used in combination with [`max`](#max) and [`roundToBaseUnit`](#roundtobaseunit) to set up a fixed date range.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### minorGridLines?


</td>
<td type class="table-cell-type">


<code>


[GridLines]({% slug api_charts_gridlines %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the minor grid lines.
These are the lines that are an extension of the minor ticks through the body of the Chart.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### minorTicks?


</td>
<td type class="table-cell-type">


<code>


[AxisTicks]({% slug api_charts_axisticks %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the category axis minor ticks.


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


Sets the unique category axis name.
To associate a series with a category axis, set the [`series.categoryAxis`]({% slug api_charts_seriesitem %}#categoryaxis) option to the name of the axis.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### notes?


</td>
<td type class="table-cell-type">


<code>


[CategoryAxisNotes]({% slug api_charts_categoryaxisnotes %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the category axis notes.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### pane?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the name of the pane in which the category axis has to be rendered.
If not set, the axis will be rendered in the first (default) pane.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### plotBands?


</td>
<td type class="table-cell-type">


<code>


[PlotBand]({% slug api_charts_plotband %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the plot bands of the category axis.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### rangeLabels?


</td>
<td type class="table-cell-type">


<code>


[CategoryAxisRangeLabels]({% slug api_charts_categoryaxisrangelabels %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the date axis date range labels.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### reverse?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Determines if the category axis direction is reversed.
By default, categories are listed from left to right and from bottom to top.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### roundToBaseUnit?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Determines if the Chart rounds the first and last date to the nearest base unit.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### select?


</td>
<td type class="table-cell-type">


<code>


[CategoryAxisSelect]({% slug api_charts_categoryaxisselect %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the selected axis range.
Setting this option enables axis selection and the range is index-based, starting from zero. Categories with indexes in the range (`select.from`, `select.to`) will be selected, but the last category in the range will not be included in the selection. If the categories are dates, specify the range with date values. Selection is only supported if the axis is horizontal.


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


Sets the angle (degrees) of the first category on the axis.
Angles increase clockwise with zero to the left and negative values are acceptable.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### title?


</td>
<td type class="table-cell-type">


<code>


[CategoryAxisTitle]({% slug api_charts_categoryaxistitle %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the title of the category axis.
To display the title, set the [`categoryAxis.title.text`]({% slug api_charts_categoryaxistitle %}#text) option.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### type?


</td>
<td type class="table-cell-type">


<code>


"date" | "category"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the category axis type.
Use `"category"` for a discrete category axis or `"date"` for a specialized axis for displaying chronological data.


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


Determines if the Chart displays the category axis.
By default, the category axis is visible.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### weekStartDay?


</td>
<td type class="table-cell-type">


<code>


[WeekStartDay]({% slug api_charts_weekstartday %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the week start day when the `baseUnit` is set to `"weeks"`.


</td>
</tr>
</tbody>
</table>



