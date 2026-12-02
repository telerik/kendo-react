---
title: GridScrollableSettings
description: "Learn how to build custom functionality when working with the React Grid by Kendo UI with the help of the GridScrollableSettings."
api_reference: true
type: inner_api
slug: api_grid_gridscrollablesettings
---

# GridScrollableSettings
Defines the scrollable settings for the Grid.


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


#### mode?


</td>
<td type class="table-cell-type">


<code>


[ScrollMode]({% slug api_grid_scrollmode %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the scroll mode.

The available options are:
- `none`&mdash;Renders no scrollbar.
- `scrollable`&mdash;Default scroll mode. Requires the `height` option.
- `virtual`&mdash;Renders a portion of the data while the user scrolls.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### scrollbar?


</td>
<td type class="table-cell-type">


<code>


"default" | "proxied"


</code>


</td>
<td class="table-cell-default">


<code>


'default'


</code>


</td>
<td class="table-cell-comment">


Controls the scrollbar rendering style.

- `default`&mdash;Uses the native browser scrollbar (default).
- `proxied`&mdash;Renders a native scrollbar-based overlay on top of the content area,
  eliminating the white-space flash during virtual scrolling jumps.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### wheelMultiplier?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">


<code>


1


</code>


</td>
<td class="table-cell-comment">


Multiplies the scrolling distance reported by mouse-wheel and trackpad input.
Applies to the `scrollable` and `virtual` modes with both scrollbar styles.

Must be a positive, finite number. Values that are zero, negative, `NaN`, or `Infinity`
fall back to the default.





</td>
</tr>
</tbody>
</table>



