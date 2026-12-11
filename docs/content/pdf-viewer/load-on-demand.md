---
title: Load Pages on Demand
description: 'Load the pages of large PDF documents on demand with the KendoReact PDF Viewer to improve the initial loading time and the memory consumption.'
components: ["pdfviewer"]
slug: load_on_demand_pdfviewer
position: 8
tier: premium
---

# Load Pages on Demand

The KendoReact PDF Viewer can render pages on demand. Rendering only the pages needed at startup reduces initial rendering time and memory use for large PDFs.

The viewer renders additional pages as you scroll through the document or jump to a page with the pager.

To enable the feature, set the [`loadOnDemand`]({% slug api_pdf-viewer_pdfviewerprops %}#toc-loadondemand) property to `true`.

The [`loadOnDemandPageSize`]({% slug api_pdf-viewer_pdfviewerprops %}#toc-loadondemandpagesize) property controls how many pages render initially. The default is `1`, so only the first page renders at startup. Set a higher value to render more pages initially.

> When pages load on demand, the Search tool finds matches only in the pages that are already rendered.

The following configuration renders the first two pages at startup:

```jsx
<PDFViewer url="large-document.pdf" loadOnDemand={true} loadOnDemandPageSize={2} />
```

The following example uses the default initial page count. Scroll through the PDF or use the pager to render more pages.

<demo metaUrl="pdf-viewer/load-on-demand/func/" height="780"></demo>

## Deferring the PDF Viewer

Deferring the PDF Viewer delays initialization of the entire component, not just rendering of individual pages. Use React state to render the PDF Viewer only after the user interacts with the placeholder. The PDF request starts when the viewer mounts.

Use a [Skeleton](slug:overview_skeleton) to reserve space before the viewer mounts. Use [`onRenderLoader`]({% slug api_pdf-viewer_pdfviewerprops %}#onrenderloader) to display a loading status while the document opens and `onError` to show a message if loading fails.

In the following example, click the placeholder or activate **Preview Document** to load the PDF.

<demo metaUrl="pdf-viewer/deferred-loading/func/" height="680"></demo>

## Suggested Links

-   [React PDF Viewer](slug://overview_pdfviewer)
-   [API Reference of the KendoReact PDF Viewer]({% slug api_pdf-viewer_pdfviewer %})
-   [PDF Viewer Toolbar]({% slug toolbar_pdfviewer %})
-   [PDF Viewer Events]({% slug events_pdfviewer %})
-   [PDF Viewer Keyboard Navigation]({% slug keyboard_navigation_pdfviewer %})
