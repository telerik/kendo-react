---
title: ChartPaneProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartPaneProps."
api_reference: true
type: inner_api
slug: api_charts_chartpaneprops
---

# ChartPaneProps
Represents the props of the KendoReact ChartPane component ([see example](https://www.telerik.com/kendo-react-ui/components/charts/chart/elements/panes)).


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


Sets the background color of the pane.
Accepts a valid CSS color string, including hex and rgb.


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


Configures the border of the pane.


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


React child components that can be used to configure nested chart pane components.

Supported child components include pane title configuration components for customizing
the appearance and content of pane titles.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### clip?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Determines if the Charts in the pane have to be clipped.
By default, all Charts except the Radar and Polar Charts are clipped.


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


Sets the height of the pane in pixels.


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


Sets the margin of the pane.
A numeric value sets all margins.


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


Sets the unique name of the pane.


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


Sets the padding of the pane.
A numeric value sets all paddings.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### title?


</td>
<td type class="table-cell-type">


<code>


string | [PanesTitle]({% slug api_charts_panestitle %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configures the title of the pane.
To display the title, set the [`panes.title.text`]({% slug api_charts_panestitle %}#text) option.


</td>
</tr>
</tbody>
</table>



