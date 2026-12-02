---
title: SchedulerQuickCreateFormProps
description: "Learn how to build custom functionality when working with the React Scheduler by Kendo UI with the help of the SchedulerQuickCreateFormProps."
api_reference: true
type: inner_api
slug: api_scheduler_schedulerquickcreateformprops
---

# SchedulerQuickCreateFormProps
Represents the props of the KendoReact [SchedulerQuickCreateForm](https://www.telerik.com/kendo-react-ui/components/scheduler/api/schedulerquickcreateform) component.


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


#### anchor


</td>
<td type class="table-cell-type">


<code>


"null" | HTMLElement


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The anchor element the popover is positioned against.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dataItem


</td>
<td type class="table-cell-type">


<code>


any


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the draft `dataItem` created for the slot and visualized inside the quick-create popover.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onCancel?


</td>
<td type class="table-cell-type">


<code>


(event: [SchedulerQuickCreateFormStateChangeEvent]({% slug api_scheduler_schedulerquickcreateformstatechangeevent %})&lt;null&gt;) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fires when the quick-create form is cancelled.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onMoreOptions?


</td>
<td type class="table-cell-type">


<code>


(event: [SchedulerQuickCreateFormStateChangeEvent]({% slug api_scheduler_schedulerquickcreateformstatechangeevent %})&lt;any&gt;) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fires when the `More options` button is clicked to open the full editor.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onSubmit


</td>
<td type class="table-cell-type">


<code>


(event: [SchedulerQuickCreateFormStateChangeEvent]({% slug api_scheduler_schedulerquickcreateformstatechangeevent %})&lt;any&gt;) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fires when the quick-create form is submitted through the `Save` button or the `Enter` key.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### show


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Controls the visibility of the quick-create popover.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### validator?


</td>
<td type class="table-cell-type">


<code>


FormValidatorType


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


A validation function applied to the quick-create form values. Behaves like the `validator` of the [SchedulerForm](https://www.telerik.com/kendo-react-ui/components/scheduler/api/schedulerform).


</td>
</tr>
</tbody>
</table>



