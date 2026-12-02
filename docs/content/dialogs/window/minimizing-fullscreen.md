---
title: Minimizing and Maximizing
description: 'Control the minimized, default, and full screen states of the KendoReact Window.'
components: ['window']
slug: windowstage_window
position: 60
---

# Minimizing and Maximizing

The Window title bar provides commands to minimize it, maximize it to the viewport, or restore its default size. The [`stage`](slug:api_dialogs_windowprops#toc-stage) property reflects the current view and accepts `DEFAULT`, `MINIMIZED`, or `FULLSCREEN`.

## Persisting the State

To set the initial stage and keep it in sync with the title bar actions, control the Window by:

1. Setting the [`stage`](slug:api_dialogs_windowprops#toc-stage) property.
1. Updating the value in the [`onStageChange`](slug:api_dialogs_windowprops#toc-onstagechange) event handler by using the `state` field of the event.

If you close and reopen the Window while the parent retains the stage value, the Window reopens in the last stage.

The following example keeps the stage in the parent component and changes it from the title bar and from external buttons.

<demo metaUrl="dialogs/window/minimize-fullscreen/func/" height="450"></demo>

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)

-   [API Reference of the Window](slug:api_dialogs_windowprops)
