---
title: DatAInsightsComposerRemoveEvent
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerRemoveEvent."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerremoveevent
---

# DatAInsightsComposerRemoveEvent
Context passed to `onRemove` when the user removes the component.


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


[DatAInsightsComponentType]({% slug api_datainsights-composer_datainsightscomponenttype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The visualization type rendered for this configuration.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### config


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsConfig]({% slug api_datainsights-composer_datainsightsconfig %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The current configuration.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dataset?


</td>
<td type class="table-cell-type">


<code>


[DatasetDescriptor]({% slug api_datainsights-composer_datasetdescriptor %}) [intersected](https://www.typescriptlang.org/docs/handbook/advanced-types.html#intersection-types) with { data: object[]; }


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The dataset used to render this configuration, when its identity is known.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### syntheticEvent


</td>
<td type class="table-cell-type">


<code>


SyntheticEvent&lt;HTMLButtonElement&gt;


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The click event of the Remove button.


</td>
</tr>
</tbody>
</table>



