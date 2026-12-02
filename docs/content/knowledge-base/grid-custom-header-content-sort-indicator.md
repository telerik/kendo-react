---
title: Showing Custom Content with the Grid Sort Indicator
description: 'How can I show custom content in a KendoReact Grid header and keep the built-in sort indicator without duplicating the column title?'
type: how-to
page_title: Showing Custom Content with the Grid Sort Indicator - KendoReact Grid
slug: grid-custom-header-content-sort-indicator
tags: kendoreact, grid, custom-header-cell, sorting, sort-indicator
ticketid: 0
res_type: kb
category: knowledge-base
components: ["grid"]
---

## Environment

<table>
    <tbody>
        <tr>
            <td>Product Version</td>
            <td>16.1.0</td>
        </tr>
        <tr>
            <td>Product</td>
            <td>Progress® KendoReact Grid</td>
        </tr>
    </tbody>
</table>

## Description

I want to replace the default Grid header content with my own icon and custom markup, but I also need to keep the built-in sort indicator. When I render only my custom content, the sort direction disappears. When I render the default `children`, the column title appears twice.

This knowledge base article also answers the following questions:

-   How can I show a custom icon and the built-in sort indicator in a Grid header?
-   Which `GridCustomHeaderCellProps` property contains the sort icon for the active column?
-   How can I preserve click-to-sort behavior when using a custom header cell?

## Solution

1. Define a custom header cell that receives `GridCustomHeaderCellProps` and render `HeaderThElement` with `thProps` to preserve the Grid's header attributes and keyboard behavior.
2. When you replace the default title, do not render `children`. Render your custom content and `sortIcon` separately. The `sortIcon` slot is `null` when the column is not sorted and includes the built-in direction icon and sort-order badge when it is sorted.
3. Attach `onClick` to the header link to preserve click-to-sort behavior. Render `columnMenu` and `resizer` as separate slots if the column uses those features.
4. Enable sorting on the Grid and the custom column. The following example starts with the status column sorted so the custom icon and built-in sort indicator appear together.

> If your installed Grid version does not expose the separate `sortIcon` slot, use `columnMenuWrapperProps.sort` and the column `field` to find the current sort descriptor and render its direction icon manually. Use the separate slot when it is available.

<demo metaUrl="knowledge-base/grid/grid-custom-header-content-sort-indicator/" height="460"></demo>

## See Also

-   [Grid Custom Header, Footer, Filter, and Group Cells](https://www.telerik.com/kendo-react-ui/components/grid/cells/header-footer-filter-cells)
-   [GridCustomHeaderCellProps API](https://www.telerik.com/kendo-react-ui/components/grid/api/gridcustomheadercellprops)
