---
title: ZoomEvent
description: "Learn how to build custom functionality when working with the React PDFViewer by Kendo UI with the help of the ZoomEvent."
api_reference: true
type: inner_api
slug: api_pdf-viewer_zoomevent
---

# ZoomEvent
The KendoReact [PDFViewer](https://www.telerik.com/kendo-react-ui/components/pdf-viewer/api/pdfviewer) ZoomEvent object.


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


#### syntheticEvent


</td>
<td type class="table-cell-type">


<code>


undefined | SyntheticEvent&lt;any&gt;


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


A React `SyntheticEvent`. It is not available when the zoom changes through the mouse wheel or a pinch gesture.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### target


</td>
<td type class="table-cell-type">


<code>


[PDFViewerHandle]({% slug api_pdf-viewer_pdfviewerhandle %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The event target object.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### zoom


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The zoom value.


</td>
</tr>
</tbody>
</table>



