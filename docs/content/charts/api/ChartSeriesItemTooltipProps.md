---
title: ChartSeriesItemTooltipProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartSeriesItemTooltipProps."
api_reference: true
type: inner_api
slug: api_charts_chartseriesitemtooltipprops
---

# ChartSeriesItemTooltipProps
Represents the props of the KendoReact ChartSeriesItemTooltip component ([see example](https://www.telerik.com/kendo-react-ui/components/charts/chart/elements/tooltips)).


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


Sets the background color of the tooltip.
Accepts a valid CSS color string, including HEX and RGB.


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


Configures the border options.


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


Sets the text color of the tooltip.
Accepts a valid CSS color string, including HEX and RGB.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### font?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the font of the tooltip.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### format?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the format of the labels.
The value is formatted using the [`format` method from `@progress/kendo-intl`](https://github.com/telerik/kendo-intl?tab=readme-ov-file#general-formatting).

Use different value placeholders depending on the Chart type.

The Area, Bar, Column, Funnel, Pyramid, Line, and Pie Charts use `{0}` as the value placeholder.

The Bubble Chart uses `{0}` for x value, `{1}` for y value, `{2}` for size value, and `{3}` for category name.

The Scatter and ScatterLine Charts use `{0}` for x value and `{1}` for y value.

The Candlestick and OHLC Charts use `{0}` for open value, `{1}` for high value, `{2}` for low value, `{3}` for close value, and `{4}` for category name.

The RangeArea, RangeBar, and RangeColumn Charts use `{0}` for from value and `{1}` for to value.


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


Sets the padding of the tooltip.
A numeric value sets all paddings.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### render?


</td>
<td type class="table-cell-type">


<code>


(props: [TooltipContext]({% slug api_charts_tooltipcontext %})) => ReactNode


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


A function that can be used to create a custom tooltip template.

The function accepts a `TooltipContext` object as an argument and should return a React element
that represents the custom tooltip content.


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


Determines if the Chart displays the series tooltip.
By default, the series tooltip is not displayed.


</td>
</tr>
</tbody>
</table>



