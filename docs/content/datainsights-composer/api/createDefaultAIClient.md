---
title: createDefaultAIClient
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the createDefaultAIClient."
api_reference: true
type: inner_api
slug: api_datainsights-composer_createdefaultaiclient
---

# createDefaultAIClient
The default, ready-made `DatAInsightsComposerAIClient`: builds prompts, requests structured JSON
output, and sanitizes/maps the response into `DatAInsightsConfig`s. Supply a `DatAInsightsComposerAITransport`
for how to actually reach an AI provider (fetch to your own backend proxy, an SDK call,
...) — this factory has no opinion about that, and no React dependency.

#### Parameters
##### transport
<code>


[DatAInsightsComposerAITransport]({% slug api_datainsights-composer_datainsightscomposeraitransport %})


</code>


##### options?
<code>


[CreateDefaultAIClientOptions]({% slug api_datainsights-composer_createdefaultaiclientoptions %})


</code>


#### Returns
<code>


[DatAInsightsComposerAIClient]({% slug api_datainsights-composer_datainsightscomposeraiclient %}) [intersected](https://www.typescriptlang.org/docs/handbook/advanced-types.html#intersection-types) with { setModel: setModel; }


</code>

