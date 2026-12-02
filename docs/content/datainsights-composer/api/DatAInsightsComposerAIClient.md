---
title: DatAInsightsComposerAIClient
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsComposerAIClient."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightscomposeraiclient
---

# DatAInsightsComposerAIClient
AI orchestration client used by `DatAInsightsComposer`. Implementations receive
only field metadata — never data rows — and return a `DatAInsightsComposerAIResponse`.

A production implementation should call a backend endpoint rather than an LLM
directly, since the browser cannot hold AI provider credentials — see
`createDefaultAIClient`, which posts to a host-provided backend endpoint.

Configs are always validated before rendering, but only `createDefaultAIClient` sanitizes the
rest of the response. A custom client should pass its model output through
`toDatAInsightsComposerAIResponse`; otherwise `message` and `candidateKeys` render as given.



## Methods

<table class="api-table api-table-methods">
<thead class="api-table-methods-head">
<tr>
<th>


#### generateAsync


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Initial generation — no existing configs. May return more than one config to render together.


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


prompt


</td>
<td type>


<code>


string


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


fields


</td>
<td type>


<code>


[FieldDescriptor]({% slug api_datainsights-composer_fielddescriptor %})[]


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


options?


</td>
<td type>


<code>


[DatAInsightsComposerAIRequestOptions]({% slug api_datainsights-composer_datainsightscomposerairequestoptions %})


</code>


</td>
<td>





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


Promise&lt;[DatAInsightsComposerAIResponse]({% slug api_datainsights-composer_datainsightscomposerairesponse %})&gt;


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


#### refineAsync


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Follow-up refinement — passes the current set of configs as context.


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


followUpPrompt


</td>
<td type>


<code>


string


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


fields


</td>
<td type>


<code>


[FieldDescriptor]({% slug api_datainsights-composer_fielddescriptor %})[]


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


currentConfigs


</td>
<td type>


<code>


[DatAInsightsConfig]({% slug api_datainsights-composer_datainsightsconfig %})[]


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


options?


</td>
<td type>


<code>


[DatAInsightsComposerAIRequestOptions]({% slug api_datainsights-composer_datainsightscomposerairequestoptions %})


</code>


</td>
<td>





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


Promise&lt;[DatAInsightsComposerAIResponse]({% slug api_datainsights-composer_datainsightscomposerairesponse %})&gt;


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


#### selectComponentsAsync


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Resolves which dataset(s) and component type(s) a prompt is asking for, when the host
has more than one dataset available (`datasets`) and this instance is already
bound to one of them. Runs before generation on every `generateAsync` call, so a bound
module can still route part of a request to a different dataset — e.g. "grid with sales
orders and a chart with sales people" while bound to `sales_orders` resolves to
`[{ datasetId: 'sales_orders', componentType: 'Grid' }, { datasetId: 'sales_persons',
componentType: 'Chart' }]`. `DatAInsightsComposer` then calls `generateAsync` once per
selection (scoped to that dataset's own fields, steered to that `componentType` via
`allowedComponentTypes`) and stamps `datasetId` onto each resulting config itself — the
AI is never asked to read or write `datasetId` directly.

Optional — a client without it never routes across datasets; every config renders
against the active dataset's fields, exactly as when `datasets` has one entry.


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


prompt


</td>
<td type>


<code>


string


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


datasets


</td>
<td type>


<code>


[DatasetDescriptor]({% slug api_datainsights-composer_datasetdescriptor %})[]


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


options?


</td>
<td type>


<code>


[DatAInsightsComposerAIRequestOptions]({% slug api_datainsights-composer_datainsightscomposerairequestoptions %})


</code>


</td>
<td>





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


Promise&lt;[DatasetsAndComponentsSelectionResult]({% slug api_datainsights-composer_datasetsandcomponentsselectionresult %})&gt;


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


#### selectDatasetAsync


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Resolves which dataset best matches a prompt when this instance has no active dataset.

Optional — a host without it binds datasets by its own means, driven by
`onPromptSubmit`. A bare `string` return is equivalent to `{ datasetId }`.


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


prompt


</td>
<td type>


<code>


string


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


datasets


</td>
<td type>


<code>


[DatasetDescriptor]({% slug api_datainsights-composer_datasetdescriptor %})[]


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


options?


</td>
<td type>


<code>


[DatAInsightsComposerAIRequestOptions]({% slug api_datainsights-composer_datainsightscomposerairequestoptions %})


</code>


</td>
<td>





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


Promise&lt;"null" | string | [DatasetSelectionResult]({% slug api_datainsights-composer_datasetselectionresult %})&gt;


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


#### selectFollowUpAsync


</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td>


Decides, before a follow-up prompt refines the single config on screen, whether the prompt
still fits the current dataset or needs another one — e.g. a chart of `sales_orders`
followed by "show open support tickets by priority". Runs only when more than one dataset
with fields is available. `datasets` carries metadata only, never rows.

With `intent: 'Valid'` and the current `datasetId`, `DatAInsightsComposer` refines the
current config as usual. With another `datasetId`, it generates a new config against that
dataset (no previous config is sent) and stamps `datasetId` onto it itself. The component
validates the result whatever the client returns: an unknown intent, dataset or component
type keeps the current report and shows a "couldn't find a dataset" message.

Optional — a client without it never routes a follow-up; every refine stays on the
dataset its config is bound to. Failures are reported through `onError` as `operation: 'refine'`.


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


prompt


</td>
<td type>


<code>


string


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


datasets


</td>
<td type>


<code>


[DatasetDescriptor]({% slug api_datainsights-composer_datasetdescriptor %})[]


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


current


</td>
<td type>


<code>


[FollowUpCurrentSelection]({% slug api_datainsights-composer_followupcurrentselection %})


</code>


</td>
<td>





</td>
</tr>
<tr>
<td>


options?


</td>
<td type>


<code>


[DatAInsightsComposerAIRequestOptions]({% slug api_datainsights-composer_datainsightscomposerairequestoptions %})


</code>


</td>
<td>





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


Promise&lt;[FollowUpSelectionResult]({% slug api_datainsights-composer_followupselectionresult %})&gt;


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



