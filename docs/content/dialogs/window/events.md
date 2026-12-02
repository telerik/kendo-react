---
title: Events
description: 'Learn when the KendoReact Window fires the close, move, resize, and stage change events and how to handle them in your application.'
components: ['window']
slug: events_Window
position: 96
---

# KendoReact Window Events

The KendoReact Window fires a number of events that enable you to update your application state when users interact with it.

The [`onClose`](slug:api_dialogs_windowprops#toc-onclose) event fires when the user clicks the **Close** button in the titlebar or presses `Esc` while the Window itself has focus and an `onClose` handler is attached. The [`onMove`](slug:api_dialogs_windowprops#toc-onmove) event fires while the user drags the Window, and the [`onResize`](slug:api_dialogs_windowprops#toc-onresize) event fires while the user resizes it. The [`onStageChange`](slug:api_dialogs_windowprops#toc-onstagechange) event fires when the user minimizes, maximizes, or restores the Window.

The following example demonstrates the Window events.

<demo metaUrl="dialogs/window/events/func/" height="450"></demo>

## Suggested Links

-   [Events of the Dialog](slug:events_dialog)
-   [API Reference of the Window](slug:api_dialogs_window)
