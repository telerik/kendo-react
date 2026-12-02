---
title: SeriesTrendline
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the SeriesTrendline."
api_reference: true
type: inner_api
slug: api_charts_seriestrendline
---

# SeriesTrendline
Represents the series trendlines options.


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


#### forecast?


</td>
<td type class="table-cell-type">


<code>


[TrendlineForecast]({% slug api_charts_trendlineforecast %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the trendline forecast settings.
By default, the trendline does not display a forecast and this setting is supported for Linear Trendlines on date and scatter series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### order?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">


<code>


2


</code>


</td>
<td class="table-cell-comment">


Sets the order (degree) of the Polynomial trendline.
Accepted values are from 2 to 6:
* 2&mdash;Creates a Quadratic polynomial trendline with a single extreme point (minimum or maximum) point.
* 3&mdash;Creates a Cubic polynomial trendline with up to 2 extreme points.
* 4&mdash;Creates a polynomial trendline of 4th degree with up to 3 extreme points.
* 5&mdash;Creates a polynomial trendline of 5th degree with up to 4 extreme points.
* 6&mdash;Creates a polynomial trendline of 6th degree with up to 5 extreme points.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### period?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the number of intervals to take when calculating averages.
The value should be an integer greater than 2 and this setting is supported only for Moving Average trendlines.


</td>
</tr>
</tbody>
</table>



