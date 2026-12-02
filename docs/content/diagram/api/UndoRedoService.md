---
title: UndoRedoService
description: "Learn how to build custom functionality when working with the React Diagram by Kendo UI with the help of the UndoRedoService."
api_reference: true
type: inner_api
slug: api_diagram_undoredoservice
---

# UndoRedoService
Undo-redo service.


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


#### options


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Configuration options for the observable instance.


</td>
</tr>
</tbody>
</table>



## Methods

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### add


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Standard addition of a unit. See also the batch version; begin-addCompositeUnit-commit methods.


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


undoUnit


</td>
<td type>


<code>


any


</code>


</td>
<td>


The unit to be added.


</td>
</tr>
<tr>
<td>


execute?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


If false, the unit will be added but not executed.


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


#### addCompositeItem


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Adds a unit as part of the begin-commit batch.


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


undoUnit


</td>
<td type>


<code>


any


</code>


</td>
<td>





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


#### begin


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Starts the collection of units. Add those with
the addCompositeItem method and call commit. Or cancel to forget about it.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### bind


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Binds event handlers to one or more events.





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


event


</td>
<td type>


<code>


[EventNames]({% slug api_diagram_eventnames %}) | {[key: string]: [Handler]({% slug api_diagram_handler %})}


</code>


</td>
<td>


The event name(s) to bind to, or an object mapping event names to handlers


</td>
</tr>
<tr>
<td>


handlers?


</td>
<td type>


<code>


[EventHandlers]({% slug api_diagram_eventhandlers %})


</code>


</td>
<td>


The event handler(s) to bind. Can be a function or an object mapping event names to handlers


</td>
</tr>
<tr>
<td>


one?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>


If true, the handler will be executed only once and then automatically unbound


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


[UndoRedoService]({% slug api_diagram_undoredoservice %})


</code>


</td>
<td>


The Observable instance for method chaining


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


#### cancel


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Cancels the collection process of unit started with 'begin'.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### clear


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Clears the stack.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### commit


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Commits a batch of units.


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


execute?


</td>
<td type>


<code>


boolean


</code>


</td>
<td>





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


#### count


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Gets the number of undoable units in the stack.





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


number


</code>


</td>
<td>


The number of undoable units.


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


#### destroy


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Destroys the observable instance and removes all event handlers.
This method should be called when the observable is no longer needed to prevent memory leaks.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### first


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Binds event handlers to be executed first (prepends to the handlers list).
These handlers will be called before any previously bound handlers for the same event.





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


eventName


</td>
<td type>


<code>


[EventNames]({% slug api_diagram_eventnames %})


</code>


</td>
<td>


The event name(s) to bind to


</td>
</tr>
<tr>
<td>


handlers


</td>
<td type>


<code>


[EventHandlers]({% slug api_diagram_eventhandlers %})


</code>


</td>
<td>


The event handler(s) to bind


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


[UndoRedoService]({% slug api_diagram_undoredoservice %})


</code>


</td>
<td>


The Observable instance for method chaining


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


#### one


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Binds event handlers that will be executed only once.
After execution, the handlers are automatically unbound.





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


eventNames


</td>
<td type>


<code>


[EventNames]({% slug api_diagram_eventnames %})


</code>


</td>
<td>


The event name(s) to bind to


</td>
</tr>
<tr>
<td>


handlers


</td>
<td type>


<code>


[EventHandlers]({% slug api_diagram_eventhandlers %})


</code>


</td>
<td>


The event handler(s) to bind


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


[UndoRedoService]({% slug api_diagram_undoredoservice %})


</code>


</td>
<td>


The Observable instance for method chaining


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


#### pop


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>





</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### redo


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Redo of the last undone action.


</td>
</tr>

</tbody>
</table>

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### trigger


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Triggers an event, calling all bound handlers for that event.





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


eventName


</td>
<td type>


<code>


string


</code>


</td>
<td>


The name of the event to trigger


</td>
</tr>
<tr>
<td>


eventArgs?


</td>
<td type>


<code>


any


</code>


</td>
<td>


Optional event arguments to pass to the handlers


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


boolean


</code>


</td>
<td>


True if any handler called preventDefault(), false otherwise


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


#### unbind


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Removes event handlers from events.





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


eventName?


</td>
<td type>


<code>


string


</code>


</td>
<td>


The event name to unbind from. If undefined, all events are unbound


</td>
</tr>
<tr>
<td>


handler?


</td>
<td type>


<code>


[EventHandlers]({% slug api_diagram_eventhandlers %})


</code>


</td>
<td>


The specific handler to remove. If undefined, all handlers for the event are removed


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


[UndoRedoService]({% slug api_diagram_undoredoservice %})


</code>


</td>
<td>


The Observable instance for method chaining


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


#### undo


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Rollback of the unit on top of the stack.


</td>
</tr>

</tbody>
</table>



