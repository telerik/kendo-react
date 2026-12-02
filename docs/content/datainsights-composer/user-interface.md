---
title: User Interface
description: 'Learn how to configure the prompt, the datasets display, and the disabled state of the KendoReact DatAInsights Composer.'
components: ['datainsightscomposer']
slug: userinterface_datainsights-composer
position: 32
tier: premium
---

# DatAInsights Composer User Interface

The DatAInsights Composer consists of a prompt, a display of the available datasets, and the generated visualization. This article describes how to configure them.

## Prompt

The DatAInsights Composer uses the KendoReact [PromptBox](slug:overview_promptbox) for the initial prompt and for the prompt that refines a generated visualization. The action button turns into a **Generating** button with a **Stop** icon while a request runs; clicking it stops the request and fires [`onPromptCancel`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptcancel). The component clears the prompt after each request, and the next prompt answers a [clarifying question](slug:states_and_messages_datainsights-composer#clarifications) when the AI asks one.

To get or set the text of the prompt from your code, handle [`onPromptChange`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptchange) and make the prompt [controlled](slug:controlled_datainsights-composer).

### Title and Placeholders

Set [`title`](slug:api_datainsights-composer_datainsightscomposerprops#toc-title), [`promptPlaceholder`](slug:api_datainsights-composer_datainsightscomposerprops#toc-promptplaceholder), and [`refinePromptPlaceholder`](slug:api_datainsights-composer_datainsightscomposerprops#toc-refinepromptplaceholder) to change the texts around the prompt. The default title, `What would you like to explore?`, shows until the first visualization is generated. To translate the default texts instead, see [DatAInsights Composer Globalization](slug:globalization_datainsights-composer).

```tsx-no-run
<DatAInsightsComposer
    datasets={datasets}
    aiClient={aiClient}
    title="Explore the sales orders"
    promptPlaceholder="Ask a question about the sales orders, for example: Show revenue by category"
    refinePromptPlaceholder="Refine the result, for example: Show only Europe"
/>
```

Set [`maxPromptLength`](slug:api_datainsights-composer_datainsightscomposerprops#toc-maxpromptlength) to limit the text that the user can send to the AI service, for both the initial and the refine prompt. By default, the prompt length is not limited.

### Initial Prompt

Set [`defaultPrompt`](slug:api_datainsights-composer_datainsightscomposerprops#toc-defaultprompt) to show an initial prompt text without submitting it, or [`initialPrompt`](slug:api_datainsights-composer_datainsightscomposerprops#toc-initialprompt) to submit a prompt once, when the component mounts. The component ignores `initialPrompt` when you also set `configs` or `defaultConfigs`.

```tsx-no-run
<DatAInsightsComposer
    datasets={datasets}
    aiClient={aiClient}
    initialPrompt="Show the revenue by category as a column chart"
/>
```

## Datasets

The component lists the available datasets below the prompt as chips, and in a searchable tree behind the **Data Source** button. Both show the `label` of a dataset or field, or its `id`/`name` when there is no label; the fields are for reference only, so the user mentions them in the prompt instead of selecting them. Both elements appear only when [`datasets`](slug:api_datainsights-composer_datainsightscomposerprops#toc-datasets) has at least one dataset. Hide them with [`showDatasetsList`](slug:api_datainsights-composer_datainsightscomposerprops#toc-showdatasetslist) and [`showDatasetsPanel`](slug:api_datainsights-composer_datainsightscomposerprops#toc-showdatasetspanel), both `true` by default.

<demo metaUrl="datainsights-composer/datasets-visibility/" height="1150"></demo>

## Disabled State

Set [`disabled`](slug:api_datainsights-composer_datainsightscomposerprops#toc-disabled) to `true` to disable the prompt, the action buttons, the **Data Source** button, and the dataset chips. The component still renders the current visualizations, and without a report it shows the empty prompt in the same disabled state.

<demo metaUrl="datainsights-composer/disabled/" height="1000"></demo>

## Suggested Links

-   [DatAInsights Composer Data Binding](slug:databinding_datainsights-composer)
-   [DatAInsights Composer Events](slug:events_datainsights-composer)
-   [DatAInsights Composer Globalization](slug:globalization_datainsights-composer)
-   [API Reference of the DatAInsights Composer](slug:api_datainsights-composer)
