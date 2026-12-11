---
title: Data Binding
description: 'Learn how to load PDF documents in the KendoReact PDF Viewer from a URL, a Base64 string, or an ArrayBuffer.'
components: ['pdfviewer']
slug: databinding_pdfviewer
position: 4
tier: premium
---

# Data Binding

The KendoReact PDF Viewer displays PDF documents supplied as a URL, a Base64 string, or an `ArrayBuffer`. Set one document source at a time. The **Open** tool in the toolbar also accepts only files with the `.pdf` extension.

Images that are part of a PDF document, such as scanned pages or embedded pictures, display as part of the page content. To show a standalone image file, such as a JPG or PNG file, render it with an HTML `<img>` element, or convert it to a PDF document before you pass it to the PDF Viewer.

## URL

Use the [`url`](slug:api_pdf-viewer_pdfviewerprops#url) property when the PDF is available as a web resource. Set it to a path served by your app or to a full URL that the browser can access. If the PDF is hosted on another domain, that server must allow requests from your app.

The following example loads a hosted sample PDF directly through the `url` property.

<demo metaUrl="pdf-viewer/data-binding/url/" height="750"></demo>

## Base64 String

Use the [`data`](slug:api_pdf-viewer_pdfviewerprops#data) property when your application already has the PDF content as a Base64-encoded string, such as from an API response or an embedded file. Pass the encoded string to `data`; if your source provides binary content instead, use the [`arrayBuffer`](slug:api_pdf-viewer_pdfviewerprops#arraybuffer) property.

The following example imports a sample Base64 payload and passes it to `data`.

<demo metaUrl="pdf-viewer/get-started/func/" height="750"></demo>

## ArrayBuffer

Use the [`arrayBuffer`](slug:api_pdf-viewer_pdfviewerprops#arraybuffer) property to load a PDF from raw binary data. For example, `pdfBuffer` can contain the result of calling `File.arrayBuffer()` on a PDF file.

```jsx
<PDFViewer arrayBuffer={pdfBuffer} />
```

## Suggested Links

-   [PDF Viewer Overview](slug:overview_pdfviewer)
-   [Getting Started with the PDF Viewer](slug:getstarted_pdfviewer)
-   [PDFViewerProps API](slug:api_pdf-viewer_pdfviewerprops)
