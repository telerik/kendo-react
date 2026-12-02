---
title: GridConfig
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the GridConfig."
api_reference: true
type: inner_api
slug: api_datainsights-composer_gridconfig
---

# GridConfig
Grid-specific visualization configuration.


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


#### columns


</td>
<td type class="table-cell-type">


<code>


[GridColumnConfig]({% slug api_datainsights-composer_gridcolumnconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Columns to display in the grid.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dataset?


</td>
<td type class="table-cell-type">


<code>


[DatasetConfig]({% slug api_datainsights-composer_datasetconfig %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Filter/sort/take applied to the data before rendering, plus grand-total aggregates
(independent of any grouping). Distinct from `groupDescriptors`/`sortDescriptors`/
`filterDescriptors` below, which seed the grid's own interactive UI state instead.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### filterDescriptors


</td>
<td type class="table-cell-type">


<code>


[GridFilterStateDescriptor]({% slug api_datainsights-composer_gridfilterstatedescriptor %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Pre-applied filter entries to restore in the grid's initial filter state.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### filterMode


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsFilterMode]({% slug api_datainsights-composer_datainsightsfiltermode %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Filter mode for the grid.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### fitColumns?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fits every column into the grid's width. Defaults to `false`: a grid with more columns than fit gives each a
readable width and scrolls sideways instead of squeezing them.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### groupable


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether grouping is enabled.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### groupDescriptors


</td>
<td type class="table-cell-type">


<code>


[GridGroupDescriptor]({% slug api_datainsights-composer_gridgroupdescriptor %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Group descriptors to apply initially.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### pageable?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether the grid is paged. Defaults to `true`; `false` shows every row in a single scrollable list, except that a dataset above 1,000 rows is paged anyway.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### pageSize


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Number of rows per page. Defaults to 20 when not set; ignored when `pageable` is `false`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### reorderable


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether column reordering via drag-and-drop is enabled.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### resizable


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether column resizing via drag handles is enabled.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### scrollMode


</td>
<td type class="table-cell-type">


<code>


[GridScrollMode]({% slug api_datainsights-composer_gridscrollmode %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Scroll mode for the grid.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### showToolBar


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether to show a toolbar with export buttons.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### sortable


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether sorting is enabled.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### sortDescriptors


</td>
<td type class="table-cell-type">


<code>


[GridSortDescriptor]({% slug api_datainsights-composer_gridsortdescriptor %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sort descriptors to apply initially.


</td>
</tr>
</tbody>
</table>



