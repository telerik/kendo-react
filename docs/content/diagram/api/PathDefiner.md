---
title: PathDefiner
description: "Learn how to build custom functionality when working with the React Diagram by Kendo UI with the help of the PathDefiner."
api_reference: true
type: inner_api
slug: api_diagram_pathdefiner
---

# PathDefiner
Structure combining a Point with two additional points representing the handles or tangents attached to the first point.
If the additional points are null or equal to the first point the path will be sharp.
Left and right correspond to the direction of the underlying path.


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


#### left


</td>
<td type class="table-cell-type">


<code>


"null" | [Point]({% slug api_diagram_point %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
<tr>
<td class="table-cell-name">


#### point


</td>
<td type class="table-cell-type">


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
<tr>
<td class="table-cell-name">


#### right


</td>
<td type class="table-cell-type">


<code>


"null" | [Point]({% slug api_diagram_point %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">





</td>
</tr>
</tbody>
</table>



## Constructors

### PathDefiner
<code>


(p: [Point]({% slug api_diagram_point %}), left?: "null" | [Point]({% slug api_diagram_point %}), right?: "null" | [Point]({% slug api_diagram_point %}))


</code>
Creates a path definer for a point and its optional tangent handles.

#### Parameters
##### p
<code>


[Point]({% slug api_diagram_point %})


</code>
The point on the path.

##### left?
<code>


"null" | [Point]({% slug api_diagram_point %})


</code>
The optional control point for the left tangent.

##### right?
<code>


"null" | [Point]({% slug api_diagram_point %})


</code>
The optional control point for the right tangent.



