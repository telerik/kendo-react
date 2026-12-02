---
title: ChartLegendProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartLegendProps."
api_reference: true
type: inner_api
slug: api_charts_chartlegendprops
---

# ChartLegendProps
Represents the props of the KendoReact ChartLegend component ([see example](https://www.telerik.com/kendo-react-ui/components/charts/chart/elements/legend)).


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


#### align?


</td>
<td type class="table-cell-type">


<code>


"center" | "end" | "start"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies how the legend aligns horizontally when [`position`](#position) is set to `"top"` or `"bottom"`
or aligns vertically when [`position`](#position) is set to `"left"` or `"right"`.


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


Specifies the background color of the legend. Accepts a valid CSS color string, including hex and rgb.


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


Specifies the border of the legend.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### focusHighlight?


</td>
<td type class="table-cell-type">


<code>


[FocusHighlight]({% slug api_charts_focushighlight %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the focus highlight configuration options of the Chart legend.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### height?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the height of the legend when [`orientation`](#orientation) is set to `"vertical"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### inactiveItems?


</td>
<td type class="table-cell-type">


<code>


[LegendInactiveItems]({% slug api_charts_legendinactiveitems %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the Chart inactive legend items.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### item?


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


</td>
</tr>
<tr>
<td class="table-cell-name">


#### labels?


</td>
<td type class="table-cell-type">


<code>


[LegendLabels]({% slug api_charts_legendlabels %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the label configuration of the Chart legend.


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


Specifies the margin of the Chart legend. A numeric value sets all paddings.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### markers?


</td>
<td type class="table-cell-type">


<code>


LegendMarkers


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration of the Chart legend markers.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### offsetX?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the X offset of the Chart legend. The offset is relative to the default position of the legend.
For example, a value of `20` moves the legend 20 pixels to the right of its initial position.
Negative values move the legend to the left of its current position.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### offsetY?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the Y offset of the chart legend. The offset is relative to the current position of the legend.
For example, a value of `20` moves the legend 20 pixels down from its initial position.
Negative values move the legend upwards from its current position.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### orientation?


</td>
<td type class="table-cell-type">


<code>


"vertical" | "horizontal"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the orientation of the legend items.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### padding?


</td>
<td type class="table-cell-type">


<code>


number | [Padding]({% slug api_charts_padding %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the padding of the Chart legend. A numeric value sets all paddings.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### position?


</td>
<td type class="table-cell-type">


<code>


"left" | "right" | "top" | "bottom" | "custom"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the positions of the Chart legend.
Setting the legend position to `custom` allows you to position the legend using the [`offsetX`](#offsetx) and [`offsetY`](#offsety) options.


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


Determines whether the legend items are reversed.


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


Specifies the distance (in pixels) between the legend items. Defaults to `6`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### title?


</td>
<td type class="table-cell-type">


<code>


[LegendTitle]({% slug api_charts_legendtitle %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the title of the Chart legend.
By default, the Chart will not render a legend title.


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


Determines whether the Chart displays the legend. By default, the Chart legend is visible.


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


Specifies the legend width when the [`orientation`](#orientation) is set to `"horizontal"`.


</td>
</tr>
</tbody>
</table>



