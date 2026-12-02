---
title: ChartNavigatorSeriesLabelsProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartNavigatorSeriesLabelsProps."
api_reference: true
type: inner_api
slug: api_charts_chartnavigatorserieslabelsprops
---

# ChartNavigatorSeriesLabelsProps
Represents the props of the KendoReact ChartNavigatorSeriesLabels component.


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


[SeriesLabelsAlignment]({% slug api_charts_serieslabelsalignment %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the alignment of the label when [`series.type`]({% slug api_charts_series %}#type) is set to `"donut"`, `"funnel"`, `"pyramid"` or `"pie"`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### ariaContent?


</td>
<td type class="table-cell-type">


<code>


(e: [SeriesLabelsContentArgs]({% slug api_charts_serieslabelscontentargs %})) => string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies a function which returns the content for the ARIA label for the series labels.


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


Specifies the background color of the labels. Accepts a valid CSS color string, including HEX and RGB.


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


Specifies the border of the labels.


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


React child components that can be used to configure nested chart series label components.

Supported child components include label configuration components for specialized chart types.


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


Specifies the text color of the labels. Accepts a valid CSS color string, including HEX and RGB.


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


Specifies a function which returns the Chart series label content.
You can split the text into multiple lines by using line feed characters (`"\n"`).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### distance?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the distance between the labels when [`series.type`]({% slug api_charts_series %}#type)   is set to `"donut"` or `"pie"`.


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


Specifies the font style of the labels.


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


Specifies the format of the labels.
The value is formatted using the [`format` method from `@progress/kendo-intl`](https://github.com/telerik/kendo-intl?tab=readme-ov-file#general-formatting).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### from?


</td>
<td type class="table-cell-type">


<code>


[SeriesLabelsFrom]({% slug api_charts_serieslabelsfrom %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the `from` label configuration of the Chart series.
Displays the series from labels when either the [`series.labels.visible`]({% slug api_charts_serieslabels %}#visible) or
the [`series.labels.from.visible`]({% slug api_charts_serieslabelsfrom %}#visible) option is set to `true`.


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


Specifies the margin of the labels. A numeric value sets all margins.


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


Specifies the padding of the labels. A numeric value sets all paddings.
Bar and Column series always apply full padding and ignore this setting.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### position?


</td>
<td type class="table-cell-type">


<code>


[SeriesLabelsPosition]({% slug api_charts_serieslabelsposition %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the position of the labels.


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


Specifies the rotation angle of the labels. By default, the labels are not rotated.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### to?


</td>
<td type class="table-cell-type">


<code>


[SeriesLabelsTo]({% slug api_charts_serieslabelsto %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the `to` label configuration of the Chart series.
Displays the series to labels when either the [`series.labels.visible`]({% slug api_charts_serieslabels %}#visible) or
the [`series.labels.to.visible`]({% slug api_charts_serieslabelsto %}#visible) option is set to `true`.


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


If set to `true`, the Chart displays the series labels.
By default, the Chart series labels are not displayed.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### visual?


</td>
<td type class="table-cell-type">


<code>


(e: [SeriesLabelsVisualArgs]({% slug api_charts_serieslabelsvisualargs %})&lt;[Chart]({% slug api_charts_chart %})&gt;) => Element


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies a function that can be used to create a custom visual for the labels.


</td>
</tr>
</tbody>
</table>



