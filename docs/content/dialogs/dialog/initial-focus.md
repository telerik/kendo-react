---
title: Initial Focus
description: 'Specify the initially focused element of the KendoReact Dialog component.'
components: ["dialog"]
slug: initial_focus_dialogs
position: 5
---

# Initial Focus

The Dialog provides the ability to specify which element receives focus when the component opens.

By default, the Dialog focuses the first focusable element in its content, excluding the elements in the title bar. To focus a specific element instead, set the [`autoFocusedElement`](slug:api_dialogs_dialogprops#toc-autofocusedelement) property to a query selector that matches an element inside the Dialog.

To focus the Dialog wrapper instead, set the [`autoFocus`](slug:api_dialogs_dialogprops#toc-autofocus) property to `true`. When `autoFocus` is `true` and `autoFocusedElement` is not set, the Dialog focuses its wrapper. When both are set, the Dialog ignores `autoFocusedElement` and focuses the first focusable element in its content, excluding the title bar.

The following example focuses the first input element instead of the first focusable element in the Dialog.

<demo metaUrl="dialogs/dialog/initial-focus/" height="400"></demo>

## Suggested Links

-   [API Reference of the Dialog](slug:api_dialogs_dialog)
