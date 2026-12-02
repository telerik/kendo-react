---
title: ChartDatAInsightsConfig
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the ChartDatAInsightsConfig."
api_reference: true
type: inner_api
slug: api_datainsights-composer_chartdatainsightsconfig
---

# ChartDatAInsightsConfig
Chart-specific visualization configuration produced by the AI.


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


#### componentType


</td>
<td type class="table-cell-type">


<code>


"Chart"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
<tr>
<td class="table-cell-name">


#### config


</td>
<td type class="table-cell-type">


<code>


[ChartConfig]({% slug api_datainsights-composer_chartconfig %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Chart layout and series settings.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### datasetId?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Key of the dataset (from `datasets`) this config's fields/rows come from.
Optional — omitted (or equal to the active dataset's `datasetId`) means the
config renders against the active dataset. A value that names a dataset the host does not provide
is rejected by validation instead of falling back to the active dataset. When more than one dataset is available, the
composer sets it on every config it generates or refines, so a saved config keeps its
dataset even if the active one changes later. It comes from the dataset routing stages of a
`DatAInsightsComposerAIClient` (`selectComponentsAsync`, `selectFollowUpAsync`) — a client is
never asked to author this field itself, and any value returned inline in a config is overwritten.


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


AI-generated description based on the prompt.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### height?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Output height in pixels, set only when the prompt asks for a specific height. Defaults to 400.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### title?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


AI-generated human-readable title.


</td>
</tr>
</tbody>
</table>



