---
title: Visibility
description: 'Show or hide the KendoReact Window in React projects.'
components: ['window']
slug: visibility_window
position: 30
---

# Visibility

By default, the KendoReact Window is visible whenever you render it.

To show or hide the Window, render it conditionally based on a state variable. A falsy condition removes the Window from the view.

```jsx-no-run
    // Unmount the Window to hide it.
    {visible && <Window />}
```

To hide the Window based on user interaction, handle the [`onClose`](slug:api_dialogs_windowprops#toc-onclose) event and update the state that controls its rendering. The titlebar **Close** button and the `Esc` key trigger this event, but do not hide the Window automatically.

The following example starts with an open Window. Click the titlebar **Close** button or one of the action buttons to hide it, then click **Open Window** to show it again.

<demo metaUrl="dialogs/window/overview/func/" height="450"></demo>

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)
-   [API Reference of the Window](slug:api_dialogs_window)
