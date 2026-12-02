---
title: ChartNavigatorSeriesHighlightProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartNavigatorSeriesHighlightProps."
api_reference: true
type: inner_api
slug: api_charts_chartnavigatorserieshighlightprops
---

# ChartNavigatorSeriesHighlightProps
Represents the props of the KendoReact ChartNavigatorSeriesHighlight component.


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


Specifies the border of the highlighted Chart series.
Computes the color automatically from the base point color.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to
`"donut"`, `"bubble"`, `"pie"`, `"candlestick"`, or `"ohlc"`.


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


Specifies the highlight color. Accepts a valid CSS color string, including HEX and RGB.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"donut"` or `"pie"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### inactiveOpacity?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the opacity of the series when another series is highlighted.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### line?


</td>
<td type class="table-cell-type">


<code>


[HighlightLine]({% slug api_charts_highlightline %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the line of the highlighted Chart series.
Computes the color automatically from the base point color.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"candlestick"` or `"ohlc"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### markers?


</td>
<td type class="table-cell-type">


<code>


MarkersHighlight


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the appearance of the highlighted point markers.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"line"`, `"area"`, `"scatter"`, `"scatterLine"`, or `"rangeArea"`.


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


Specifies the opacity of the highlighted points.
This option is supported when [`series.type`]({% slug api_charts_series %}#type) is set to `"bubble"`, `"pie"`, or `"donut"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### toggle?


</td>
<td type class="table-cell-type">


<code>


(e: [HighlightToggleArgs]({% slug api_charts_highlighttoggleargs %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies a function for handling the toggling of the points highlight.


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


Determines whether the Chart highlights the series when the user hovers over it with the mouse.
When set to `true`, the Chart highlights the series when the user hovers over it with the mouse.
By default, the highlighting of the Chart series is enabled.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### visual?


</td>
<td type class="table-cell-type">


<code>


(e: [HighlightVisualArgs]({% slug api_charts_highlightvisualargs %})&lt;[Chart]({% slug api_charts_chart %})&gt;) => Element


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies a function for setting custom visuals for the point highlights.


</td>
</tr>
</tbody>
</table>



