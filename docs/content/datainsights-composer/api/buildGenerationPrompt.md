---
title: buildGenerationPrompt
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the buildGenerationPrompt."
api_reference: true
type: inner_api
slug: api_datainsights-composer_buildgenerationprompt
---

# buildGenerationPrompt
Builds the system prompt for a generate/refine call. When `allowedComponentTypes` names
exactly one type (e.g. after `selectComponentsAsync` routing), the other two component
shapes/docs/rules are omitted entirely, trimming the prompt's fixed instruction text.

#### Parameters
##### fields
<code>


[FieldDescriptor]({% slug api_datainsights-composer_fielddescriptor %})[]


</code>
The fields of the dataset.

##### currentConfigs
<code>


undefined | [DatAInsightsConfig]({% slug api_datainsights-composer_datainsightsconfig %})[]


</code>
The configurations being refined. Omit them to generate a new visualization.

##### options?
<code>


Pick&lt;[DatAInsightsComposerAIRequestOptions]({% slug api_datainsights-composer_datainsightscomposerairequestoptions %})&gt;


</code>
The request options that the component passes to the AI client. Forward the `options`
argument of the AI client method to build a prompt that matches the request.

#### Returns
<code>


string


</code>

