---
title: GridCustomHeaderCellProps
description: "Learn how to build custom functionality when working with the React Grid by Kendo UI with the help of the GridCustomHeaderCellProps."
api_reference: true
type: inner_api
slug: api_grid_gridcustomheadercellprops
---

# GridCustomHeaderCellProps
The properties of the header Grid Cell.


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


#### children


</td>
<td type class="table-cell-type">


<code>


ReactNode | ReactNode[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The default children of the table cell.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### columnMenu?


</td>
<td type class="table-cell-type">


<code>


React.ReactNode


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The default column menu / filter button wrapper for the column.

`null` when the column has no column menu configured. Render this inside your custom
header cell to preserve the built-in filter popup, column menu, and their keyboard and
accessibility behavior.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### columnMenuWrapperProps


</td>
<td type class="table-cell-type">


<code>


[GridColumnMenuWrapperProps]({% slug api_grid_gridcolumnmenuwrapperprops %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The props of the Grid column menu wrapper.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### field?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The column field in which the cell is located.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### index?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The index of the column.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onClick?


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The `click` event handler of the cell.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### resizer?


</td>
<td type class="table-cell-type">


<code>


React.ReactNode


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The default column resize handle.

Render this inside your custom header cell (typically as the last child) to preserve the
built-in column resizing behavior.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### selectionChange


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The `selectionChange` event handler of the cell.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### selectionValue


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The `selectionValue` event handler of the column in which the cell is located.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### sortIcon?


</td>
<td type class="table-cell-type">


<code>


React.ReactNode


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The default sort direction icon and sort-order badge for the column.

`null` when the column is not currently sorted. Render this inside your custom header cell
to keep the built-in sort indicator without reimplementing sort icon rendering. The
click-to-sort behavior remains attached to the `onClick` prop.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### thProps?


</td>
<td type class="table-cell-type">


<code>


"null" | [GridThAttributes]({% slug api_grid_gridthattributes %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The props and attributes that are applied to the `th` element by default.

Use this property with the [HeaderThElement](https://www.telerik.com/kendo-react-ui/components/datatools/api/headerthelement)
component to preserve the built-in header cell behavior such as accessibility attributes,
keyboard navigation, and column metadata.

For a usage example, see [Custom Header, Footer, and Filter Cells](https://www.telerik.com/kendo-react-ui/components/grid/cells/header-footer-filter-cells) article.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### title?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The title of the column in which the cell is located.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### titleElement?


</td>
<td type class="table-cell-type">


<code>


React.ReactNode


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The default column title element (`<span class="k-column-title">` with the column title text).

Render this inside your custom header cell to reuse the built-in title styling and the
grouping-row text class instead of rebuilding the title span yourself. Combine it with
additional custom content (icons, badges, etc.) to keep the default appearance while
extending it.


</td>
</tr>
</tbody>
</table>



