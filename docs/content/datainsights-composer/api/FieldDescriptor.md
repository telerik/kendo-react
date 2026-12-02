---
title: FieldDescriptor
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the FieldDescriptor."
api_reference: true
type: inner_api
slug: api_datainsights-composer_fielddescriptor
---

# FieldDescriptor
Describes a single field in a dataset. Sent to the AI — never the actual data rows.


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


Optional semantic hint for the AI (e.g. `"Revenue in USD, excludes returns"`).
Interpolated directly into the system prompt sent to the model — treat it as
trusted, host-curated content, not as a place to pass through untrusted user input.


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


Optional display name override (e.g. `"Total Revenue"`).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### name


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Matches the property key in the data (e.g. `"Revenue"`).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### type


</td>
<td type class="table-cell-type">


<code>


"string" | "number" | "boolean" | "date"


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Data type of the field.


</td>
</tr>
</tbody>
</table>



