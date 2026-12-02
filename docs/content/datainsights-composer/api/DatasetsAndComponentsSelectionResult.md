---
title: DatasetsAndComponentsSelectionResult
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatasetsAndComponentsSelectionResult."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datasetsandcomponentsselectionresult
---

# DatasetsAndComponentsSelectionResult
The outcome of `DatAInsightsComposerAIClient.selectComponentsAsync`.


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


#### message?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Human-readable explanation used when `selections` is empty/omitted.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### selections?


</td>
<td type class="table-cell-type">


<code>


[DatasetComponentSelection]({% slug api_datainsights-composer_datasetcomponentselection %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


One entry per visualization the prompt asked for. `DatAInsightsComposer` generates each
selection separately (scoped to only that dataset's fields, steered to only that
`componentType`), then stamps `datasetId` onto the resulting config itself. Omit (or
leave empty) when the request is ambiguous or can't be routed — pair with `message` to
explain why, which routes the component to `'clarification'`.


</td>
</tr>
</tbody>
</table>



