---
title: Using fitColumns method to change the width of a column to fit its content
description: An example on how to use the fitColumns method for fitting content in a column - KendoReact Grid.
type: how-to
page_title: Use fitColumns method for changing the width of a column to fit its content - KendoReact Grid
slug: grid-using-fitColumns-method
tags: grid, kendoreact, fitColumns, width
ticketid:
res_type: kb
category: knowledge-base
components: ["grid"]
---

## Environment

<table>
    <tbody>
	    <tr>
	    	<td>Product Version</td>
	    	<td>5.9.0</td>
	    </tr>
	    <tr>
	    	<td>Product</td>
	    	<td>Progress® KendoReact Grid</td>
	    </tr>
    </tbody>
</table>

## Description

I want to change the width of the columns to fit the content.

## Solution

The [`fitColumns`](slug:api_grid_gridhandle#fitcolumns) method of the Grid handle changes the width of the specified columns to fit their content. The method accepts an array of column IDs and measures the content that is currently rendered in the Grid.

The following example demonstrates how to fit two columns when the Grid mounts.

{% meta height:450 %}
{% embed_file grid/using-fitColumns-method/app.jsx preview %}
{% embed_file grid/using-fitColumns-method/main.jsx %}
{% endmeta %}

To use the `fitColumns` method:

1. Get a reference to the Grid through the `ref` property.

    ```jsx
    const gridRef = React.useRef(null);
    ```

1. Find the IDs of the columns that you want to fit. Set the [`id`](slug:api_grid_gridcolumnprops#id) property of a column to use a known value, or read the generated IDs from the [`columns`](slug:api_grid_gridhandle#columns) collection of the Grid handle.

    ```jsx
    <Grid ref={gridRef} data={data}>
        <GridColumn id="orderDate" field="OrderDate" />
        <GridColumn id="shipName" field="ShipName" />
    </Grid>
    ```

1. Call `fitColumns` with the column IDs after the Grid renders the content that you want to measure.

    ```jsx
    React.useEffect(() => {
        gridRef.current?.fitColumns(['orderDate', 'shipName']);
    }, []);
    ```

## Fitting Columns After the Data Changes

The `fitColumns` method measures the rendered cells at the moment you call it. To account for later changes to the data, cell formatting, or rendered content, call the method again after the updates render. For example, when data loads after mount, call `fitColumns` after the data is rendered.

React runs the `useEffect` callbacks after it updates the DOM. To measure the formatted values, call `fitColumns` in an effect that depends on the rendered data. For example, to fit columns with the IDs `orderDate` and `shipName`:

```jsx
React.useEffect(() => {
    if (gridRef.current && data.length > 0) {
        gridRef.current.fitColumns(['orderDate', 'shipName']);
    }
}, [data]);
```

The Grid applies the column [`format`](slug:api_grid_gridcolumnprops#format) when it renders the cells. The effect measures those formatted values. If a custom cell loads or changes its content asynchronously, call `fitColumns` after that content renders.

## Fitting Columns Without the Header Width

The `fitColumns` method calculates the width from both the header cells and the data cells of each column, and applies the larger value. As a result, a column with a long title is at least as wide as its title.

To size a column based only on the data, calculate the width yourself and set it through the [`width`](slug:api_grid_gridcolumnprops#width) property of the column instead of calling `fitColumns`. For example, measure the longest formatted cell value with the Canvas `measureText` method and add the horizontal padding of the cells. For a runnable example, see [Setting the Width of the Column Based on the Content](slug:grid-column-auto-width).

To keep the header readable when the column is narrower than its title, wrap or shorten the title text, or show the full title in a tooltip.

## See Also

- [Resizing Grid Columns](slug:resizing_columns_grid)
- [Setting the Width of the Column Based on the Content](slug:grid-column-auto-width)
- [GridHandle API](slug:api_grid_gridhandle)
