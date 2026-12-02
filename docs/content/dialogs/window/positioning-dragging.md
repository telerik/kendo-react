---
title: Positioning and Dragging
description: 'Set the position of the KendoReact Window and move it by dragging.'
components: ['window']
slug: positioningdragging_window
position: 55
---

# Positioning and Dragging

The Window enables you to [set its position](#toc-positioning) and [move it by dragging](#toc-dragging).

## Positioning

To specify the initial position of the Window, use its [`initialTop`](slug:api_dialogs_windowprops#toc-initialtop) and [`initialLeft`](slug:api_dialogs_windowprops#toc-initialleft) properties. In this uncontrolled mode, the Window manages its position internally after the initial render. If `initialTop` and `initialLeft` are not provided, the Window is initially positioned at the center of the viewport.

To control the position from your application state, set the [`top`](slug:api_dialogs_windowprops#toc-top) and [`left`](slug:api_dialogs_windowprops#toc-left) properties. Handle the [`onMove`](slug:api_dialogs_windowprops#toc-onmove) event to receive the updated coordinates while the user drags the Window, and store them in the state so that the Window follows the pointer.

The following example sets the initial position of the Window.

<demo metaUrl="dialogs/window/positioning/func/" height="650"></demo>

## Dragging

By default, the Window enables you to move it by dragging its title bar. To control this behavior, use the [`draggable`](slug:api_dialogs_windowprops#toc-draggable) property. Set it to `false` to prevent the user from dragging the Window.

The following behaviors apply to dragging:

-   Dragging is not available while the Window is in the `FULLSCREEN` stage.
-   When the Window itself has focus, the arrow keys move it by a fixed step.
-   The [`onMove`](slug:api_dialogs_windowprops#toc-onmove) event fires during dragging and its `end` field is `true` when the user drops the Window.

The following example lets you toggle the [`draggable`](slug:api_dialogs_windowprops#toc-draggable) prop of the Window.

<demo metaUrl="dialogs/window/dragging/func/" height="650"></demo>

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)

-   [API Reference of the Window](slug:api_dialogs_windowprops)
