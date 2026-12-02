---
title: FloatingToolbarHandle
description: "Learn how to build custom functionality when working with the React Buttons by Kendo UI with the help of the FloatingToolbarHandle."
api_reference: true
type: inner_api
slug: api_buttons_floatingtoolbarhandle
---

# FloatingToolbarHandle
Represents the FloatingToolbar handle.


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


#### element


</td>
<td type class="table-cell-type">


<code>


"null" | HTMLDivElement


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Represents the root element of the FloatingToolbar popup container.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### focus


</td>
<td type class="table-cell-type">


<code>


() => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Moves focus into the FloatingToolbar at its current roving-tabindex position.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### props


</td>
<td type class="table-cell-type">


<code>


Readonly&lt;[FloatingToolbarProps]({% slug api_buttons_floatingtoolbarprops %})&gt;


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Represents the props of the FloatingToolbar component.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### setPosition


</td>
<td type class="table-cell-type">


<code>


(position: { left: number; top: number; }) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Moves the FloatingToolbar to an absolute position by applying the passed `top` and `left`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### toolbar


</td>
<td type class="table-cell-type">


<code>


"null" | [ToolbarHandle]({% slug api_buttons_toolbarhandle %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Represents the handle of the Toolbar hosted inside the FloatingToolbar.


</td>
</tr>
</tbody>
</table>



