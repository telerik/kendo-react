---
title: Action Buttons
description: 'Render action buttons beneath the content of the KendoReact Window by using the WindowActionsBar and set their layout.'
components: ['window']
slug: actionbuttons_window
position: 65
---

# Action Buttons

The KendoReact Window supports displaying action buttons beneath its content. Action buttons let users confirm, cancel, or choose between the outcomes of the Window.

To define action buttons, place the buttons inside a `WindowActionsBar` element as a direct child of the Window and handle their click actions in your application. The Window renders the `WindowActionsBar` below the content area.

To change the alignment of the buttons, set the [`layout`](slug:api_dialogs_windowactionsbarprops#toc-layout) property of the `WindowActionsBar` to one of the following values:

-   `start`&mdash;Aligns the buttons to the start of the Window.
-   `center`&mdash;Centers the buttons.
-   `end`&mdash;Aligns the buttons to the end of the Window. This is the default value.
-   `stretched`&mdash;Stretches the buttons to fill the width of the Window.

The following example renders action buttons in a `WindowActionsBar` and lets you change their layout.

<demo metaUrl="dialogs/window/action-buttons/func/" height="450"></demo>

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)

-   [Titlebar](slug:title_window)

-   [API Reference of the Window](slug:api_dialogs_window)

-   [API Reference of the WindowActionsBar](slug:api_dialogs_windowactionsbarprops)
