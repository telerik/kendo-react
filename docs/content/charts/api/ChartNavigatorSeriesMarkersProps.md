---
title: ChartNavigatorSeriesMarkersProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartNavigatorSeriesMarkersProps."
api_reference: true
type: inner_api
slug: api_charts_chartnavigatorseriesmarkersprops
---

# ChartNavigatorSeriesMarkersProps
Represents the props of the KendoReact ChartNavigatorSeriesMarkers component.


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


Specifies the background color of the series markers.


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


Specifies the border of the markers.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### borderRadius?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the border radius in pixels when `type` is set to `"roundedRect"`. Defaults to 1/5 of the marker size.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### from?


</td>
<td type class="table-cell-type">


<code>


[SeriesMarkers]({% slug api_charts_seriesmarkers %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the Chart series marker configuration for the `from` point. Supported for the RangeArea and VerticalRangeArea series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### rotation?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the rotation angle of the markers.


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


Specifies the marker size in pixels.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### to?


</td>
<td type class="table-cell-type">


<code>


[SeriesMarkers]({% slug api_charts_seriesmarkers %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the Chart series marker configuration for the `to` point. Supported for the RangeArea and VerticalRangeArea series.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### type?


</td>
<td type class="table-cell-type">


<code>


[MarkerType]({% slug api_charts_markertype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the shape of the series markers.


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


If set to `true`, the Chart displays the series markers.
By default, the Chart series markers are displayed.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### visual?


</td>
<td type class="table-cell-type">


<code>


(e: [MarkersVisualArgs]({% slug api_charts_markersvisualargs %})&lt;[Chart]({% slug api_charts_chart %})&gt;) => Element


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies a function for creating a custom visual for the markers.


</td>
</tr>
</tbody>
</table>



