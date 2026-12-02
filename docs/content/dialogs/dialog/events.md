---
title: Events
description: 'Learn when the KendoReact Dialog fires the onClose event and how to handle it to hide the Dialog in React projects.'
components: ['dialog']
slug: events_dialog
position: 6
---

# Dialog Events

The KendoReact Dialog fires the [`onClose`](slug:api_dialogs_dialogprops#toc-onclose) event when the user clicks the titlebar **Close** button or presses `Esc`. The event argument holds the original event and the Dialog instance.

To close the Dialog in this event handler, update the state that controls its rendering. The Dialog handles `Esc` only when you attach an `onClose` handler.

The buttons you place inside the [`DialogActionsBar`](slug:api_dialogs_dialogactionsbarprops) have their own `onClick` handlers and do not fire `onClose`. The following example handles `onClose` and the click of an action button.

<demo metaUrl="dialogs/dialog/events/func/" height="450"></demo>

## Suggested Links

-   [API Reference of the Dialog](slug:api_dialogs_dialog)
