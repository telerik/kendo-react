---
title: ChartNavigatorProps
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the ChartNavigatorProps."
api_reference: true
type: inner_api
slug: api_charts_chartnavigatorprops
---

# ChartNavigatorProps
Represents the props of the KendoReact ChartNavigator component.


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


#### categoryAxis?


</td>
<td type class="table-cell-type">


<code>


[CategoryAxis]({% slug api_charts_categoryaxis %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the configuration options of the category axis.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### hint?


</td>
<td type class="table-cell-type">


<code>


[NavigatorHint]({% slug api_charts_navigatorhint %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the default options of the navigator hint.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### pane?


</td>
<td type class="table-cell-type">


<code>


[Pane]({% slug api_charts_pane %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the navigator pane configuration.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### position?


</td>
<td type class="table-cell-type">


<code>


"top" | "bottom"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the position of the navigator.
By default, the navigator is positioned at the bottom.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### select?


</td>
<td type class="table-cell-type">


<code>


[NavigatorSelect]({% slug api_charts_navigatorselect %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the initially selected range.
If no range is specified, the full range of values is shown.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### series?


</td>
<td type class="table-cell-type">


<code>


[Series]({% slug api_charts_series %}) | [Series]({% slug api_charts_series %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


An array of series definitions.
Accepts the same options as the root series collection.
Omitting the array and specifying a single series is also acceptable.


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


Specifies the visibility of the navigator.


</td>
</tr>
</tbody>
</table>



