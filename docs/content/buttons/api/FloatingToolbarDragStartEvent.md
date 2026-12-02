---
title: FloatingToolbarDragStartEvent
description: "Learn how to build custom functionality when working with the React Buttons by Kendo UI with the help of the FloatingToolbarDragStartEvent."
api_reference: true
type: inner_api
slug: api_buttons_floatingtoolbardragstartevent
---

# FloatingToolbarDragStartEvent
Represents the `dragStart` event of the FloatingToolbar.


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


#### drag


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Indicates that the operation was initiated by a pointer drag.
When the FloatingToolbar is moved through the keyboard, the value is `false`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### isDefaultPrevented


</td>
<td type class="table-cell-type">


<code>


() => boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Returns `true` if `preventDefault` was called on the event.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### left


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The new `left` value of the FloatingToolbar.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### nativeEvent


</td>
<td type class="table-cell-type">


<code>


undefined | Event


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


A native DOM event, or `undefined` when the toolbar is moved through `setPosition`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### preventDefault


</td>
<td type class="table-cell-type">


<code>


() => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Cancels the drag or Move mode operation.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### target


</td>
<td type class="table-cell-type">


<code>


[FloatingToolbarHandle]({% slug api_buttons_floatingtoolbarhandle %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


An event target.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### top


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The new `top` value of the FloatingToolbar.


</td>
</tr>
</tbody>
</table>



