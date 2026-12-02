---
title: Export Selected Grid Rows to Excel
description: 'Learn how to export only selected KendoReact Grid rows to an Excel file.'
type: how-to
page_title: Export Selected Grid Rows to Excel - KendoReact Grid
slug: export-selected-rows-excel
tags: grid, excel, export, selection
res_type: kb
category: knowledge-base
components: ['grid']
---

## Environment

| Product         | Progress® KendoReact Grid |
| --------------- | ------------------------- |
| Product Version | 16.1.0                    |

## Description

How can I export only the selected rows from a KendoReact Grid to an Excel file without including the unselected rows?

This KB also answers the following questions:

-   How do I create an Excel file from checked Grid records?
-   How can I export selected rows while Grid paging is enabled?
-   How do I bind selected Grid rows to `ExcelExport`?

## Solution

To export only the selected rows, you need to track the selection state, derive the selected records, and then pass them to the `ExcelExport` component.

The following example demonstrates how to export only the selected rows from a KendoReact Grid to an Excel file. Select one or more rows and then click the "Export selected rows" button.

<demo metaUrl="knowledge-base/grid/export-selected-rows-excel/" height="500"></demo>

To export only selected Grid rows:

1. Track selection state in a [`SelectDescriptor`](slug:api_data-tools_selectdescriptor). Set the Grid [`dataItemKey`](slug:api_grid_gridprops#toc-dataitemkey) and [`select`](slug:api_grid_gridprops#toc-select) props, then update the state in [`onSelectionChange`](slug:api_grid_gridprops#toc-onselectionchange).

    ```tsx
    const [selectedState, setSelectedState] = React.useState<SelectDescriptor>({});

    const selectionChange = (event: GridSelectionChangeEvent) => {
        setSelectedState(event.select);
    };
    ```

1. Derive the selected records from the Grid data.

    ```tsx
    const selectedShipments = shipments.filter((shipment) => selectedState[shipment.id]);
    ```

1. Wrap the Grid in [`ExcelExport`](slug:api_excel-export_excelexport). In a [`GridToolbar`](slug:api_grid_gridtoolbar) command, pass the selected records to the [`save`](slug:api_excel-export_excelexport#toc-save) method. `ExcelExport` automatically uses the Grid column definitions.

    ```tsx
    const exporter = React.useRef<ExcelExport>(null);

    const exportSelectedRows = () => {
        if (exporter.current) {
            exporter.current.save(selectedShipments);
        }
    };

    <ExcelExport ref={exporter} fileName="selected-shipments.xlsx">
        <Grid data={shipments}>
            <GridToolbar>
                <Button type="button" onClick={exportSelectedRows} disabled={!selectedShipments.length}>
                    Export selected rows
                </Button>
            </GridToolbar>
            <GridColumn field="destination" title="Destination" />
            <GridColumn field="pallets" title="Pallets" />
        </Grid>
    </ExcelExport>;
    ```

## See Also

-   [Grid Row Selection](slug:selection_grid)
-   [Excel Export](slug:overview_excel-export_grid)
-   [Export Selected Grid Rows to PDF](slug:export-selected-rows-pdf)
