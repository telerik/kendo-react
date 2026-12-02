---
title: Events
description: 'Learn about the KendoReact DatAInsights Composer events and their event arguments.'
components: ['datainsightscomposer']
slug: events_datainsights-composer
position: 100
tier: premium
---

# DatAInsights Composer Events

The KendoReact DatAInsights Composer raises events for the prompt, the generated visualizations, the History, and its lifecycle state. The events notify your app about what happened. None of them is cancelable, and only [`onDataProcess`](slug:api_datainsights-composer_datainsightscomposerprops#toc-ondataprocess) uses the value that you return from the handler.

The following list describes when each event fires. For the arguments of each event, see the [API reference](slug:api_datainsights-composer_datainsightscomposerprops).

## Prompt and Generation

-   [`onPromptChange`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptchange)&mdash;Fires on every keystroke in the prompt or in the refine prompt.
-   [`onPromptSubmit`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptsubmit)&mdash;Fires on every prompt submission, including refinements. Without an `aiClient`, handle it to [run the request yourself](slug:controlled_datainsights-composer#controlled-with-your-own-request-handling).
-   [`onPromptCancel`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptcancel)&mdash;Fires when a pending request is abandoned, for example, when the user clicks **Stop**.
-   [`onStateChange`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onstatechange)&mdash;Fires after every [state](slug:states_and_messages_datainsights-composer) transition.
-   [`onError`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onerror)&mdash;Fires when an AI client call or the data processing fails, or when a visualization cannot be rendered. A request that the AI declines is not an error.

## Datasets and Data

-   [`onDatasetResolve`](slug:api_datainsights-composer_datainsightscomposerprops#toc-ondatasetresolve)&mdash;Fires when the AI selects a dataset and the component has no active one. See [multiple datasets](slug:databinding_datainsights-composer#multiple-datasets).
-   [`onDataProcess`](slug:api_datainsights-composer_datainsightscomposerprops#toc-ondataprocess)&mdash;Fires when the data of the visualization is available and when the configuration or the data changes. Return the rows to display, or `undefined` to keep the built-in processing.

## Visualizations

-   [`onConfigChange`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onconfigchange)&mdash;Fires whenever the component produces a valid set of configurations. In controlled mode, pass the new values back through the `configs` property.
-   [`onEditingChange`](slug:api_datainsights-composer_datainsightscomposerprops#toc-oneditingchange)&mdash;Fires when the component opens or closes the edit mode.
-   [`onConfirm`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onconfirm)&mdash;Fires when the user clicks **Confirm**. Use it to [persist the visualization](slug:editing_datainsights-composer#persisting-and-restoring-visualizations).
-   [`onDiscard`](slug:api_datainsights-composer_datainsightscomposerprops#toc-ondiscard)&mdash;Fires when the user clicks **Discard** and the component restores the configurations from the start of the edit mode. If the restored configurations differ from the displayed ones, `onConfigChange` also fires with the `discard` origin.
-   [`onRemove`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onremove)&mdash;Fires when the user clicks **Remove**. `onConfigChange` fires after it with the `remove` origin and empty values. When `configs` is controlled, clear them in the handler.

## History

-   [`onHistoryItemCreate`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onhistoryitemcreate)&mdash;Fires after a successful generation or refinement adds a History item.
-   [`onHistoryItemRestore`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onhistoryitemrestore)&mdash;Fires when the user restores a History item.

The following example handles the component events and logs them. It starts with a Column chart of the total revenue by region. Refine the visualization, restore a History item, and confirm or discard the changes to see the order in which the events fire. To see `onDatasetResolve`, confirm the changes, click **Remove**, and submit a new prompt, because the example has two datasets and no active one after the removal.

<demo metaUrl="datainsights-composer/events/" height="1200"></demo>

## Suggested Links

-   [DatAInsights Composer Overview](slug:overview_datainsights-composer)
-   [DatAInsights Composer Controlled Mode](slug:controlled_datainsights-composer)
-   [DatAInsights Composer States and Messages](slug:states_and_messages_datainsights-composer)
-   [Getting Started with the KendoReact DatAInsights Composer](slug:getstarted_datainsights-composer)
-   [API Reference of the DatAInsights Composer](slug:api_datainsights-composer)
