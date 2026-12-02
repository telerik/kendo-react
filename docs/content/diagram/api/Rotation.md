---
title: Rotation
description: "Learn how to build custom functionality when working with the React Diagram by Kendo UI with the help of the Rotation."
api_reference: true
type: inner_api
slug: api_diagram_rotation
---

# Rotation
Represents a rotation transformation with angle and optional center point.
Provides methods to convert to matrix form and create inverse transformations.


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


#### angle


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The rotation angle in radians.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### x


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The x coordinate of the rotation center.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### y


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The y coordinate of the rotation center.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### ZERO


</td>
<td type class="table-cell-type">


<code>


[Rotation]({% slug api_diagram_rotation %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


A static instance representing zero rotation.


</td>
</tr>
</tbody>
</table>



## Constructors

### Rotation
<code>


(angle: number, x?: number, y?: number)


</code>
Creates a new Rotation transformation.

#### Parameters
##### angle
<code>


number


</code>
The rotation angle in radians

##### x?
<code>


number


</code>
The x coordinate of the rotation center (optional)

##### y?
<code>


number


</code>
The y coordinate of the rotation center (optional)



## Methods

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### center


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets the center point of the rotation.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Point]({% slug api_diagram_point %})


</code>


</td>
<td>


A Point representing the rotation center


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### create


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Creates a new Rotation instance from an existing rotation.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


rotation


</td>
<td type>


<code>


[Rotation]({% slug api_diagram_rotation %})


</code>


</td>
<td>


The rotation to copy


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Rotation]({% slug api_diagram_rotation %})


</code>


</td>
<td>


A new Rotation instance


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### invert


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Creates an inverted version of this rotation transformation.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Rotation]({% slug api_diagram_rotation %})


</code>


</td>
<td>


A new Rotation with inverted angle


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### parse


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Parses a rotation from a string representation.





</td>
</tr>
<tr class="nested-table">
<td>
<table class="api-table api-table-parameters">
<thead class="api-table-parameters-head">
<tr>
<th class="th-name">Parameters</th>
<th class="th-type"></th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


str


</td>
<td type>


<code>


string


</code>


</td>
<td>


The string to parse


</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


[Rotation]({% slug api_diagram_rotation %})


</code>


</td>
<td>


A new Rotation instance


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### toMatrix


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Converts the rotation transformation to a matrix representation.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


Matrix


</code>


</td>
<td>


A matrix representing the rotation transformation


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### toString


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Returns a string representation of the rotation transformation.





</td>
</tr>

<tr class="nested-table">
<td>
<table class="api-table api-table-returns">
<thead class="api-table-returns-head">
<tr>
<th class="th-type">Returns</th>
<th class="th-desc"></th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td type>


<code>


string


</code>


</td>
<td>


String representation in CSS transform format


</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>



