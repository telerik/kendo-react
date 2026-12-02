---
title: ChartXAxisNotesLabelProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartXAxisNotesLabelProps."
api_reference: true
type: inner_api
slug: api_charts_chartxaxisnoteslabelprops
---

# ChartXAxisNotesLabelProps
Represents the props of the KendoReact ChartXAxisNotesLabel component.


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


Sets the background color of the label.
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


Configures the border of the label.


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


Sets the text color of the label.
Accepts a valid CSS color string, including HEX and RGB.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### content?


</td>
<td type class="table-cell-type">


<code>


(e: [AxisNoteContentArgs]({% slug api_charts_axisnotecontentargs %})) => string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the function which returns the label content.
The function argument contains a `value` field which defines the axis value. You can split the text into multiple lines by using line feed characters (`"\n"`).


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


Sets the font style of the label.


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


Sets the format for displaying the notes label.
The value is formatted using the [`format` method from `@progress/kendo-intl`](https://github.com/telerik/kendo-intl?tab=readme-ov-file#general-formatting).
Contains one placeholder (`"{0}"`) which represents the value.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### position?


</td>
<td type class="table-cell-type">


<code>


[NoteLabelPosition]({% slug api_charts_notelabelposition %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the position of the labels.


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


Sets the rotation angle of the label.
By default, the label is not rotated.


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


Determines if the Chart displays the X-axis notes label.
By default, the X-axis notes label is visible.


</td>
</tr>
</tbody>
</table>



