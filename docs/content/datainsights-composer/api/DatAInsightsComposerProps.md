---
title: DatAInsightsComposerProps
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerProps."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposerprops
---

# DatAInsightsComposerProps
Props for `DatAInsightsComposer`.

Note: `DatAInsightsComposer` (and all derived type/prop names below) is an illustrative
placeholder name for this prototype — not final, released naming.

Unrecognized props are spread onto the root element.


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


#### aiClient?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsComposerAIClient]({% slug api_datainsights-composer_datainsightscomposeraiclient %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


AI orchestration client. The host application owns the concrete implementation (real
or mock). When omitted, there is no built-in mock: a submit only raises `onPromptSubmit`,
and the host runs the request and passes the result back through `configs`, `message`,
`loading` and `history`. With no client and no `onPromptSubmit`, submitting does nothing.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### configs?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsConfig]({% slug api_datainsights-composer_datainsightsconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The rendered configurations. Supplying it makes the component controlled — it only
ever renders what the host passes in, and reports intended changes through
`onConfigChange`. Usually one entry, but an AI response may resolve to several
components rendered together.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### configSettings?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsComposerConfigSettings]({% slug api_datainsights-composer_datainsightscomposerconfigsettings %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fixes options on every config the AI generates or refines, for example `{ grid: { sortable: false } }`.
A fixed value replaces the AI's own and is stored in the config, History and saved JSON; options left
out stay AI-driven. It does not change configs the host passes in through `configs`, `defaultConfigs`
or `history`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### currentHistoryId?


</td>
<td type class="table-cell-type">


<code>


"null" | string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The selected History item. Supplying it makes the selection controlled; pair it with `history`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### datasetId?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Active dataset key. If omitted, the only entry in `datasets` is active when there is exactly
one. A key that matches no entry leaves no dataset active.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### datasets?


</td>
<td type class="table-cell-type">


<code>


[DatasetDescriptor]({% slug api_datainsights-composer_datasetdescriptor %})[]


</code>


</td>
<td class="table-cell-default">


<code>


[]


</code>


</td>
<td class="table-cell-comment">


Dataset metadata and any rows currently available to render. Row data is local to the
host and never sent to the AI client. Omit `data` while rows are loading; use `[]` when
the dataset is loaded and empty.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### defaultConfigs?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsConfig]({% slug api_datainsights-composer_datainsightsconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The initial configurations for an uncontrolled component. Ignored once `configs` is set.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### defaultEditing?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">


<code>


false


</code>


</td>
<td class="table-cell-comment">


Whether an uncontrolled component starts in edit mode. Read once on mount; ignored once `editing` is set.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### defaultPrompt?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">


<code>


''


</code>


</td>
<td class="table-cell-comment">


The initial prompt text for an uncontrolled prompt. Seeds the PromptBox only — it is
not submitted.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### disabled?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Disables every input and action, still rendering the current configs read-only.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### editing?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether edit mode is open, making the refine prompt and Confirm, Discard and History actions
available. Supplying it makes edit mode controlled; the component reports user intent through
`onEditingChange`. Discard restores the configs captured on opening, or the configs active
immediately before the first History restore in that edit session.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### height?


</td>
<td type class="table-cell-type">


<code>


string | number


</code>


</td>
<td class="table-cell-default">


<code>


500


</code>


</td>
<td class="table-cell-comment">


Minimum height of the component once a report is shown. A number is in pixels; the component grows when its
content, such as a taller generated output, needs more room. The generated output itself
is 400px high unless the prompt asks for another height.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### history?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsComposerHistory]({% slug api_datainsights-composer_datainsightscomposerhistory %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The History items. Supplying it makes History controlled: the component shows exactly
this list and reports changes through `onHistoryItemCreate`, `onHistoryItemRestore` and
`onDiscard`. Pass the new list back to keep them in sync, and add items yourself when
the host produces configs without an `aiClient`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### initialCurrentHistoryId?


</td>
<td type class="table-cell-type">


<code>


"null" | string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Initially selected History item; defaults to the newest initial item.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### initialHistory?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsComposerHistory]({% slug api_datainsights-composer_datainsightscomposerhistory %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Initial History items for an uncontrolled component. Read once on mount; ignored once `history` is set.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### initialPrompt?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


A prompt to auto-submit once on mount. Ignored when `configs`/`defaultConfigs` is set,
and it does not re-fire on later updates.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### loading?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Forces the loading visual regardless of internal request state.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### maxPromptLength?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The maximum length of a prompt, applied to the prompt input. Unset by default, so there is no
limit. Set it to bound how much text a user can send to the AI service.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### message?


</td>
<td type class="table-cell-type">


<code>


"null" | [DatAInsightsComposerMessage]({% slug api_datainsights-composer_datainsightscomposermessage %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The message shown over the report, or in the prompt card when there is none. Supplying it
makes the message controlled: it replaces the component's own error, declined and
clarification messages, and `null` shows none. Clear it yourself when the user moves on,
for example from `onPromptSubmit`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onConfigChange?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerConfigChangeEvent]({% slug api_datainsights-composer_datainsightscomposerconfigchangeevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired whenever a valid set of configs is produced, from any origin.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onConfirm?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerConfirmEvent]({% slug api_datainsights-composer_datainsightscomposerconfirmevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired when Confirm is activated, including the current History item ID (or `null` when the configs are not in History). Confirm closes edit mode with or without it.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onDataProcess?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerDataProcessEvent]({% slug api_datainsights-composer_datainsightscomposerdataprocessevent %})) => undefined | object[] | Promise&lt;undefined | object[]&gt;


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Processes the rows of each config yourself, for example on a server. Return the rows to show
instead of the built-in filter, sort and row limit of the config's `dataset`, or `undefined` to keep
the built-in processing. A Grid still sorts, groups and pages the returned rows itself, and a
Gauge reduces them with its own filter and aggregate. Called once the dataset's `data` is
defined, and again when the config or the rows change. A rejection fires `onError` with
`operation: 'processData'` and falls back to the built-in processing. Returned rows are shown
as they are, so the "no data" message for a filter that matches nothing is not shown.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onDatasetResolve?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerDatasetResolveEvent]({% slug api_datainsights-composer_datainsightscomposerdatasetresolveevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired when AI selection resolves a dataset while no dataset is active. Set `datasetId` to
the resolved key and provide that entry's fields. The composer keeps loading and then sends the
prompt itself once that dataset is active; the user can stop it meanwhile. Only fires with an
`aiClient`; without one, set `datasetId` yourself.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onDiscard?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerDiscardEvent]({% slug api_datainsights-composer_datainsightscomposerdiscardevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired when the built-in Discard action restores the edit baseline: configs captured when edit
mode opened, or, after a History restore, configs active immediately before the first restore
in that session. A pending request is cancelled first (`onPromptCancel` fires). When restored
configs differ from the rendered ones, `onConfigChange` also fires with `origin: 'discard'`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onEditingChange?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerEditingChangeEvent]({% slug api_datainsights-composer_datainsightscomposereditingchangeevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired when the component opens or closes edit mode: Refine, a refine request, an AI or host
result over a refine, Confirm and Discard. It is not fired for changes the host makes through `editing`.
When `editing` is controlled, pass the new value back to apply it.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onError?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerErrorEvent]({% slug api_datainsights-composer_datainsightscomposererrorevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired when an AI client call rejects, with `operation: 'generate'`, `'refine'` or `'selectDataset'`, and when
a report fails to render, with `operation: 'render'`. A report that fails to render is replaced by a message
and shown again when its config changes. Declined requests are not errors.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onHistoryItemCreate?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerHistoryItemCreateEvent]({% slug api_datainsights-composer_datainsightscomposerhistoryitemcreateevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired after a successful generate or refine creates a History item for its resulting configs. Only fires with an `aiClient`; without one, add the item to `history` yourself.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onHistoryItemRestore?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerHistoryItemRestoreEvent]({% slug api_datainsights-composer_datainsightscomposerhistoryitemrestoreevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired when the user restores a History item.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onPromptCancel?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerPromptCancelEvent]({% slug api_datainsights-composer_datainsightscomposerpromptcancelevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired when an in-flight request is abandoned, including a host-driven one stopped from the loader; abort it here.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onPromptChange?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerPromptChangeEvent]({% slug api_datainsights-composer_datainsightscomposerpromptchangeevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired on every keystroke in the prompt or refine PromptBox.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onPromptSubmit?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerPromptSubmitEvent]({% slug api_datainsights-composer_datainsightscomposerpromptsubmitevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired on every prompt submit, including refines.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onRemove?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerRemoveEvent]({% slug api_datainsights-composer_datainsightscomposerremoveevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired when the user removes this component instance, with its config, component type, and resolved dataset.
An uncontrolled component then returns to the empty prompt and clears its History, unless `history` or
`currentHistoryId` is controlled. When `configs` is controlled, clear them here to remove the report.
`onConfigChange` also fires, after `onRemove`, with empty `values` and `origin: 'remove'`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onStateChange?


</td>
<td type class="table-cell-type">


<code>


(event: [DatAInsightsComposerStateChangeEvent]({% slug api_datainsights-composer_datainsightscomposerstatechangeevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fired after every lifecycle state transition.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### prompt?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The prompt text. Supplying it makes the prompt controlled.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### promptPlaceholder?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Placeholder for the initial prompt input.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### refinePromptPlaceholder?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Placeholder for the refine/edit input.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### showDatasetsList?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">


<code>


true


</code>


</td>
<td class="table-cell-comment">


Shows the chip list of available datasets under the PromptBox. Each chip opens a popup with
that dataset's fields.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### showDatasetsPanel?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">


<code>


true


</code>


</td>
<td class="table-cell-comment">


Shows the Datasets button while datasets exist and enables its TreeView popup of datasets
and their fields. When false, both the button and the popup are hidden.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### title?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Title above the prompt box in the `empty` state, in message states with no report, and while
generating. Replaces the native `title` attribute on the root element.


</td>
</tr>
</tbody>
</table>



