---
title: DatAInsightsFilterNode
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsFilterNode."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightsfilternode
---

# DatAInsightsFilterNode
Recursive filter node. Either a leaf (`field` + `operator` + `value`) or a branch
(`logic` + `children`). Used as the AI-facing filter descriptor that is later mapped
to `@progress/kendo-data-query` filter descriptors for evaluation.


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


#### children?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsFilterNode]({% slug api_datainsights-composer_datainsightsfilternode %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Child filter nodes. Populated on branch nodes only. The AI is asked for at least 2 nodes: the sanitizer
collapses a group with one valid child into that child and drops an empty group, and `validateConfig`
rejects a group with fewer than 2 children.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### field?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The data field to filter on. Populated on leaf nodes only.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### fieldType?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsFieldType]({% slug api_datainsights-composer_datainsightsfieldtype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The runtime type of the filtered field. Populated on leaf nodes only.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### logic?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsFilterLogic]({% slug api_datainsights-composer_datainsightsfilterlogic %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Logical operator combining the children. Populated on branch nodes only.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### operator?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsFilterOperator]({% slug api_datainsights-composer_datainsightsfilteroperator %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The filter operator. Populated on leaf nodes only.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### value?


</td>
<td type class="table-cell-type">


<code>


"null" | string | number | boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The value to compare against. Populated on leaf nodes only.


</td>
</tr>
</tbody>
</table>



