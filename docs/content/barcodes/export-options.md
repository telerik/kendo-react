---
title: Export Options
description: 'Export the KendoReact Barcodes components to images, PDF, or SVG in React projects.'
components: ['barcode', 'qrcode']
slug: export_barcodes
position: 4
---

# Export Options

The Barcode and QR Code provide built-in support for Image, SVG, and PDF export.

You can send the export output to a remote service as a Base64-encoded string or save it on the client machine.

Similar to all KendoReact components, the Barcode and QR Code can also be included in PDF documents created by the [PDF Export](slug:overview_pdfgenerator) component.

The Barcodes support the following options:

-   [Exporting to an image](#toc-exporting-to-images)
-   [Exporting to the Scalable Vector Graphics (SVG) image format](#toc-exporting-to-svg)
-   [Exporting to a drawing visual](#toc-exporting-to-drawing-visuals)
-   [Exporting to the Portable Document Format (PDF)](#toc-exporting-to-pdf)

## Exporting to Images

The following example demonstrates how to save the Barcode as a PNG image by using the `Barcode` ref's [`exportImage`](slug:api_barcodes_barcodehandle#toc-exportimage) and the `QRCode` ref's [`exportImage`](slug:api_barcodes_qrcodehandle#toc-exportimage) methods.

<demo metaUrl="barcodes/export-options/to-image/func/" height="300"></demo>

## Exporting to SVG

The following example demonstrates how to save the Barcode and QR Code as an SVG file by using the `Barcode` ref's [`exportSVG`](slug:api_barcodes_barcodehandle#toc-exportsvg) and the `QRCode` ref's [`exportSVG`](slug:api_barcodes_qrcodehandle#toc-exportsvg) methods.

<demo metaUrl="barcodes/export-options/to-svg/func/" height="300"></demo>

## Exporting to Drawing Visuals

The `Barcode` ref's [`exportVisual`](slug:api_barcodes_barcodehandle#toc-exportvisual) and the `QRCode` ref's [`exportVisual`](slug:api_barcodes_qrcodehandle#toc-exportvisual) methods return a [Drawing](slug:overview_drawing) scene which you can further process.

The following example demonstrates how to export the Barcodes as a Drawing visual scene by using the `exportVisual` method.

<demo metaUrl="barcodes/export-options/to-visuals/func/" height="400"></demo>

## Exporting to PDF

The following example demonstrates how to save a section containing a Barcode and a QR Code as a PDF file by using the [PDF Export](slug:overview_pdfgenerator) component.

<demo metaUrl="barcodes/export-options/to-pdf/func/" height="400"></demo>

## Suggested Links

-   [API Reference of the `Barcode`](slug:api_barcodes_barcode)
-   [API Reference of the `QRCode`](slug:api_barcodes_qrcode)
