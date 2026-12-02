---
title: Action Buttons
description: 'Render action buttons and customize their content in the KendoReact Dialog.'
components: ['dialog']
slug: actionbuttons_dialog
position: 3
---

# Action Buttons

The KendoReact Dialog supports displaying action buttons beneath its content. Action buttons let users confirm, cancel, or choose between the outcomes of the Dialog.

To define action buttons in the Dialog, place the buttons inside a `DialogActionsBar` element as a direct child of the Dialog and handle their click actions in your application. The Dialog renders the `DialogActionsBar` below the content area.

To arrange the defined buttons, set the [`layout`](slug:api_dialogs_dialogactionsbarprops#layout) property of the `DialogActionsBar`:

-   `start`&mdash;Aligns the buttons to the start of the Dialog.
-   `center`&mdash;Centers the buttons.
-   `end`&mdash;Aligns the buttons to the end of the Dialog.
-   `stretched`&mdash;Stretches the buttons to fill the width of the Dialog. This is the default value.

The following example lets you change the layout of the buttons declared inside the `DialogActionsBar`.

<demo metaUrl="dialogs/dialog/action-buttons/func/" height="450"></demo>

## Suggested Links

-   [API Reference of the Dialog](slug:api_dialogs_dialog)
-   [API Reference of the DialogActionsBar](slug:api_dialogs_dialogactionsbarprops)
