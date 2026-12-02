---
title: Dimensions and Resizing
description: 'Set the dimensions of the KendoReact Window and manually resize the component by dragging its resize handles.'
components: ['window']
slug: dimensionsresizing_window
position: 40
---

# Dimensions and Resizing

The Window enables you to [set its initial width and height](#toc-dimensions), and change its dimensions by dragging the [resize handles](#toc-resizing).

## Dimensions

To define the dimensions of the Window, use its [`initialWidth`](slug:api_dialogs_windowprops#toc-initialwidth) and [`initialHeight`](slug:api_dialogs_windowprops#toc-initialheight) properties. The values are in pixels and set the size of the Window when it renders. The Window then manages its own size, so it respects the dimensions that the user sets by resizing it.

To keep the dimensions in your application state, use the [controlled mode](slug:controlled_mode_window) of the Window. Set the [`width`](slug:api_dialogs_windowprops#toc-width) and [`height`](slug:api_dialogs_windowprops#toc-height) props and update them in the [`onResize`](slug:api_dialogs_windowprops#toc-onresize) event handler.

The following example sets the initial dimensions of the Window.

<demo metaUrl="dialogs/window/dimensions/func/" height="650"></demo>

## Resizing

By default, the Window enables you to resize it by dragging its edges and corners (resize handles). To control this behavior, use the [`resizable`](slug:api_dialogs_windowprops#toc-resizable) prop. Set it to `false` to remove the resize handles and prevent users from changing the Window size.

To prevent the Window from shrinking below a specified size, set the [`minWidth`](slug:api_dialogs_windowprops#toc-minwidth) and [`minHeight`](slug:api_dialogs_windowprops#toc-minheight) props. Their default values are `120` and `100` pixels.

The [`onResize`](slug:api_dialogs_windowprops#toc-onresize) event fires while the user drags a resize handle. Use it to track or [control](slug:controlled_mode_window) the dimensions of the Window.

The following example lets you toggle the [`resizable`](slug:api_dialogs_windowprops#toc-resizable) prop of the Window.

<demo metaUrl="dialogs/window/resizable/func/" height="650"></demo>

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)

-   [API Reference of the Window](slug:api_dialogs_window)
