---
title: Initial Focus
description: 'Control whether the KendoReact Window focuses its container when it opens and learn how the Window restores focus when it closes.'
components: ['window']
slug: initial_focus_window
position: 95
---

# Initial Focus

The KendoReact Window can move focus to its container when it opens and return focus to the previously focused element when it closes.

By default, the Window focuses its container when it mounts. To keep the focus on the element that opened the Window, set the [`autoFocus`](slug:api_dialogs_windowprops#toc-autofocus) property to `false`.

The following example sets the `autoFocus` property of the Window to `false` and the `autoFocus` property of the first input inside the Window to `true`, so the focus moves to the input when the Window opens.

<demo metaUrl="dialogs/window/initial-focus/func/" height="400"></demo>

## Suggested Links

-   [API Reference of the Window](slug:api_dialogs_window)
-   [Window Visibility](slug:visibility_window)
-   [Window Keyboard Navigation](slug:keyboard_navigation_window)
