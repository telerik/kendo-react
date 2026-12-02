---
title: Titlebar
description: 'Configure the KendoReact Dialog titlebar by setting a plain text title, adding icons and custom content, hiding the titlebar, or hiding the Close button.'
components: ['dialog']
slug: title_dialog
position: 1
---

# Titlebar

The KendoReact Dialog titlebar displays a title and a built-in **Close** button. You can set a plain text title, replace the titlebar content with icons or custom components, hide the titlebar, or hide the **Close** button.

## Setting a Plain Text Title

To display a text string in the Dialog titlebar, set the [`title`](slug:api_dialogs_dialogprops#toc-title) property. This is the fastest way to label a confirmation, alert, or informational Dialog.

```jsx
<Dialog title="Unsaved Changes" />
```

The following example demonstrates a Dialog with a plain text title.

<demo metaUrl="dialogs/dialog/title/title-property/func/" height="450"></demo>

## Adding Icons and Custom Content

To add icons, images, or any React component to the titlebar, pass a React element to the [`title`](slug:api_dialogs_dialogprops#toc-title) property. The element renders inside the titlebar next to the built-in **Close** button.

```jsx
<Dialog
    title={
        <span>
            <SvgIcon icon={printIcon} /> Print this page
        </span>
    }
/>
```

The following example demonstrates a Dialog with an icon and custom text in the titlebar.

<demo metaUrl="dialogs/dialog/title/title-template/func/" height="450"></demo>

## Hiding the Titlebar

If you do not specify the [`title`](slug:api_dialogs_dialogprops#toc-title) property, the Dialog renders without a titlebar. As a result, the Dialog also does not render a **Close** button. This suits use cases where the Dialog content provides its own visual context&mdash;such as marketing overlays or media prompts.

The following example demonstrates a Dialog without a titlebar.

<demo metaUrl="dialogs/dialog/title/no-title/func/" height="450"></demo>

## Hiding the Close Button

By default, the titlebar renders a **Close** button. To remove it, set the [`closeIcon`](slug:api_dialogs_dialogprops#toc-closeicon) property to `false`.

```jsx
<Dialog title="Terms and Conditions" closeIcon={false} />
```

The `closeIcon` property controls only the visibility of the button. The [`onClose`](slug:api_dialogs_dialogprops#toc-onclose) event still fires when the user presses `Esc` and an `onClose` handler is attached. To require an explicit decision, do not hide the Dialog in the event handler, and provide [action buttons](slug:actionbuttons_dialog) for the user to respond with.

Use this feature when a dismissal without a decision is not acceptable, for example:

-   Accepting terms and conditions before proceeding.
-   Confirming or canceling a destructive action such as deleting a record.
-   Completing a required step in a wizard or multi-step workflow.
-   Acknowledging a critical system message that requires an explicit response.

## Suggested Links

-   [Dialog Action Buttons](slug:actionbuttons_dialog)
-   [Dialog Events](slug:events_dialog)
-   [Dialog Visibility](slug:visibilitty_dialog)
-   [API Reference of the Dialog](slug:api_dialogs_dialog)
-   [DialogProps API Reference](slug:api_dialogs_dialogprops)
