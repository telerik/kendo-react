---
title: ChartNavigatorSeriesLabelsToProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartNavigatorSeriesLabelsToProps."
api_reference: true
type: inner_api
slug: api_charts_chartnavigatorserieslabelstoprops
---

# ChartNavigatorSeriesLabelsToProps
Represents the props of the KendoReact ChartNavigatorSeriesLabelsTo component.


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


Sets the background color of the `to` labels.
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


Configures the border of the `to` labels.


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


Sets the text color of the `to` labels.
Accepts a valid CSS color string, including HEX and RGB.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### content?


</td>
<td type class="table-cell-type">


<code>


(e: [SeriesLabelsContentArgs]({% slug api_charts_serieslabelscontentargs %})) => string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the function which returns the Chart series `to` label content.
You can split the text into multiple lines by using line feed characters (`"\n"`).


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


Sets the font style of the `to` labels.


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


Sets the format of the `to` labels.
The value is formatted using the [`format` method from `@progress/kendo-intl`](https://github.com/telerik/kendo-intl?tab=readme-ov-file#general-formatting).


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


Sets the margin of the `to` labels.
A numeric value sets all margins.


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


Sets the padding of the `to` labels.
A numeric value sets all paddings.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### position?


</td>
<td type class="table-cell-type">


<code>


"center" | "insideBase" | "insideEnd" | "outsideEnd"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the position of the `to` labels.

The available options are:

- `"center"`&mdash;The label is positioned at the point center.
- `"insideBase"`&mdash;The label is positioned inside, near the base of the bar.
- `"insideEnd"`&mdash;The label is positioned inside, near the end of the point.
- `"outsideEnd"`&mdash;The label is positioned outside, near the end of the point.
- `"above"`&mdash;The label is positioned at the top of the marker. Applicable for the `"rangeArea"` and `"verticalRangeArea"` series.
- `"below"`&mdash;The label is positioned at the bottom of the marker. Applicable for the `"rangeArea"` and `"verticalRangeArea"` series.
- `"left"`&mdash;The label is positioned to the left of the marker. Applicable for the `"rangeArea"` and `"verticalRangeArea"` series.
- `"right"`&mdash;The label is positioned to the right of the marker. Applicable for the `"rangeArea"` and `"verticalRangeArea"` series.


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


Determines if the Chart displays the series `to` labels.
By default, the Chart series `to` labels are not displayed.


</td>
</tr>
</tbody>
</table>



