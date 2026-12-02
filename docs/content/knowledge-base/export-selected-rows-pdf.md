---
title: Export Selected Grid Rows to PDF
description: 'Learn how to export only selected KendoReact Grid rows to a PDF file.'
type: how-to
page_title: Export Selected Grid Rows to PDF - KendoReact Grid
slug: export-selected-rows-pdf
tags: grid, pdf, export, selection
res_type: kb
category: knowledge-base
components: ["grid"]
---

## Environment

| Product | Progress® KendoReact Grid |
| --- | --- |
| Product Version | 16.1.0 |

## Description

I want to export only the rows selected in a KendoReact Grid to a PDF file, without including the full data set in the document.

This KB also answers the following questions:

* How do I generate a PDF from checked Grid records?
* How do I export multiple selected Grid rows to one PDF?
* How do I bind selected Grid data to a PDFExport component?

## Solution

To export only the selected rows, you need to track the selection state, derive the selected records, and then pass them to the [`PDFExport`](slug:overview_pdfgenerator) component.

The following example demonstrates how to export only the selected rows from a KendoReact Grid to a PDF file. Select one or more rows and then click the "Export selected rows" button.

<demo metaUrl="knowledge-base/grid/export-selected-rows-pdf/" height="500"></demo>

To export only selected Grid rows:

1. Track the selection state by using the Grid `dataItemKey`, the `select` prop, and the `onSelectionChange` handler.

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

1. Render a `PDFExport` component in an off-screen container, bind it to a Grid with the selected data, and call `save` from the export command. Set a page size and a fixed export-content width to create a stable multi-row PDF layout.

   ```tsx
   <Button type="button" onClick={() => exporter.current?.save()} disabled={!selectedShipments.length}>
         Export selected rows
   </Button>

   <div style={{ left: '-10000px', position: 'absolute', top: 0 }}>
         <PDFExport ref={exporter} fileName="selected-shipments.pdf" paperSize="A4" margin="1cm">
            <div style={{ width: '500px' }}>
               <Grid data={selectedShipments}>
                  <GridColumn field="destination" title="Destination" />
                  <GridColumn field="pallets" title="Pallets" />
               </Grid>
            </div>
         </PDFExport>
   </div>
   ```

## See Also

- [Grid Row Selection](slug:selection_grid)
- [PDF Export](slug:api_pdf_pdfexport)
- [Export Selected Grid Rows to Excel](slug:export-selected-rows-excel)
