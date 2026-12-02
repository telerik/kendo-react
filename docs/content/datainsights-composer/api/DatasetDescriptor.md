---
title: DatasetDescriptor
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatasetDescriptor."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datasetdescriptor
---

# DatasetDescriptor
Lightweight metadata-only description of a dataset. Contains field definitions and
a human-readable description so the AI can reason about which dataset best matches
a user prompt.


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


#### data?


</td>
<td type class="table-cell-type">


<code>


object[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Actual data rows for this dataset. Optional, and never sent to an AI client — a
`DatAInsightsComposerAIClient` only ever receives `fields`/`DatasetDescriptor`s without this
property populated for prompting purposes. Local to the host: `DatAInsightsComposer` uses
it to render configs routed to this dataset. `undefined` means rows are not loaded yet;
`[]` means they are loaded and empty. Values of `'date'` fields may be `Date` objects or
ISO date strings; strings are read as dates.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### description?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Human-readable description of what the dataset contains. Interpolated directly into
the system prompt sent to the model — treat it as trusted, host-curated content, not
as a place to pass through untrusted user input.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### fields


</td>
<td type class="table-cell-type">


<code>


[FieldDescriptor]({% slug api_datainsights-composer_fielddescriptor %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Field definitions that describe the shape of the dataset.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### id


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Unique identifier for the dataset.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### label?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Optional display name shown in the UI instead of the key.


</td>
</tr>
</tbody>
</table>



