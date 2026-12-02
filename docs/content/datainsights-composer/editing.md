---
title: Editing and History
description: 'Learn how to edit visualizations, restore earlier versions, and persist results with the KendoReact DatAInsights Composer.'
components: ['datainsightscomposer']
slug: editing_datainsights-composer
position: 48
tier: premium
---

# DatAInsights Composer Editing and History

Users can refine generated visualizations with follow-up prompts and return to previous versions through History. Your application can also persist results between visits.

## View and Edit Modes

A generated visualization is displayed in one of two modes:

-   **View mode**&mdash;The component displays the Grid, Chart, or Gauge together with a **Refine** and **Remove** button.
-   **Edit mode**&mdash;The component displays a prompt for refining the result with **Confirm**, **Discard**, and **History** buttons.

A visualization that the AI generates opens in edit mode, so the user can approve it. A visualization that the app supplies through the `configs` or `defaultConfigs` property opens in view mode instead.

## History

Each successful generation or refinement adds a version to **History**. Select an earlier version to restore it. Refining a restored version replaces any newer versions.

## Persisting and Restoring Visualizations

Handle [`onConfirm`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onconfirm) to store the current configurations, and pass them to [`defaultConfigs`](slug:api_datainsights-composer_datainsightscomposerprops#toc-defaultconfigs) to restore the visualization. To persist History as well, store the `history` from [`onHistoryItemCreate`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onhistoryitemcreate) and restore it through `initialHistory`.

The following example saves visualizations and History in browser `localStorage`. It starts in edit mode with three prompts already in History. Select **History** to restore an earlier version, or refine the visualization and select **Confirm**. Run the example again to restore the saved result, or select **Clear storage** to remove the saved data and start with an empty prompt.

<demo metaUrl="datainsights-composer/persist-state/" height="1050"></demo>

> You are responsible for securing persisted configurations and History, including data in `localStorage`. Follow the [application security responsibilities](slug:security_datainsights-composer#responsibility-model).

## Suggested Links

-   [DatAInsights Composer Controlled Mode](slug:controlled_datainsights-composer)
-   [DatAInsights Composer Events](slug:events_datainsights-composer)
-   [DatAInsights Composer Accessibility](slug:accessibility_datainsights-composer)
-   [API Reference of the DatAInsights Composer](slug:api_datainsights-composer)
