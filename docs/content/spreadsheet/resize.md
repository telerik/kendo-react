---
title: Sheet Resizing
description: 'Get started with the KendoReact Spreadsheet and learn how to change the size of the sheet.'
components: ['spreadsheet']
slug: resize_spreadsheet
position: 40
---

# Sheet Resizing

The Spreadsheet [Sheet]({% slug api_spreadsheet_spreadsheetoptions %}) exposes a `resize` method that allows you to change the number of the rows and columns in the current sheet.

By default, the sheet automatically resizes after the user pastes more data than the current sheet size allows for and exposes flexible behavior when the user adds or deletes columns and rows from the toolbar.

> If you delete rows or columns within a sheet, the sheet may lose data. If a row or column is deleted either by using the `resize` method or by using the **Delete Row** or **Delete Column** tool, it will be removed even if it contains data.

## Using the resize Method

If the count of the rows or columns is programmatically set through the `resize` method, the user cannot revert the applied changes through the **Undo** or **Redo** tools. In this case, **Undo** and **Redo** will take effect only if the user changes the number of the rows or columns with the **Insert New Row** or **Insert New Column**, or with **Delete Row** or **Delete Column** options.

The example below demonstrates how to set the count of the rows and columns in the active sheet by using its `resize` method.

{% meta height:770 %}
{% embed_file resizing/func/app.tsx preview %}
{% embed_file resizing/func/main.tsx %}
{% embed_file resizing/func/sheets.ts %}
{% endmeta %}

## Resizing Columns and Rows

The [`resize`](slug:api_spreadsheet_sheet#resize) method changes the number of rows and columns in a sheet. To change column widths or row heights, use the following approaches.

Users can change the column width or row height directly in the Spreadsheet through user interaction. To resize a column, drag the right border of its header. To resize a row, drag the bottom border of its header. The example above supports this interaction; for instance, you can drag the border of the column **A** header.

To set the initial sizes, use the following options:

<TabStrip>
<TabStripTab title="Default Sizes">

Set [`columnWidth`](slug:api_spreadsheet_spreadsheetoptions#columnwidth) and [`rowHeight`](slug:api_spreadsheet_spreadsheetoptions#rowheight) in the Spreadsheet [`defaultProps`](slug:api_spreadsheet_spreadsheetprops#defaultprops) to change the default column width (`64` pixels) and row height (`20` pixels).

```jsx
<Spreadsheet defaultProps={{ columnWidth: 80, rowHeight: 24 }} />
```

</TabStripTab>
<TabStripTab title="Column Widths">

To set the initial width of a specific column, add its descriptor to the sheet [`columns`](slug:api_spreadsheet_sheetdescriptor#columns) array. Use `index` to identify the column and [`width`](slug:api_spreadsheet_sheetcolumn#width) to set its size in pixels.

```jsx
<Spreadsheet
    defaultProps={{
        sheets: [{ name: 'Products', columns: [{ index: 0, width: 100 }] }]
    }}
/>
```

</TabStripTab>
<TabStripTab title="Row Heights">

To set the initial height of a specific row, add its descriptor to the sheet [`rows`](slug:api_spreadsheet_sheetdescriptor#rows) array. Use `index` to identify the row and [`height`](slug:api_spreadsheet_sheetrow#height) to set its size in pixels.

```jsx
<Spreadsheet
    defaultProps={{
        sheets: [{ name: 'Products', rows: [{ index: 0, height: 40 }] }]
    }}
/>
```

</TabStripTab>
</TabStrip>

The following snippet sets the default sizes, widens the first two columns, and makes the first row taller.

```jsx
<Spreadsheet
    style={{ width: '100%', height: 500 }}
    defaultProps={{
        columnWidth: 80,
        rowHeight: 24,
        sheets: [
            {
                name: 'Products',
                columns: [
                    { index: 0, width: 100 },
                    { index: 1, width: 215 }
                ],
                rows: [
                    {
                        index: 0,
                        height: 40,
                        cells: [{ value: 'Product' }, { value: 'Description' }]
                    }
                ]
            }
        ]
    }}
/>
```

The sizes that the user applies by dragging are part of the workbook state. To persist them, call the [`toJSON`](slug:api_spreadsheet_spreadsheethandle#tojson) method of the Spreadsheet. The serialized sheets include the column `width` and row `height` values, which you can pass back through `defaultProps` or the [`fromJSON`](slug:api_spreadsheet_spreadsheethandle#fromjson) method.

## Suggested Links

-   [API Reference of the KendoReact Spreadsheet]({% slug api_spreadsheet %})
-   [SheetColumn API](slug:api_spreadsheet_sheetcolumn)
-   [SheetRow API](slug:api_spreadsheet_sheetrow)
