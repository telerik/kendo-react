---
title: Titlebar
description: 'Display a title in the KendoReact Window, customize the titlebar with icons and custom components, and replace the default titlebar buttons.'
components: ['window']
slug: title_window
position: 25
---

# Titlebar

The KendoReact Window titlebar displays the title and the default action buttons. Set a text title, replace it with a custom component that includes icons or other markup, or customize the titlebar buttons.

## Setting a Plain Text Title

To display a text string in the titlebar, set the [`title`](slug:api_dialogs_windowprops#toc-title) property. Use this approach for document viewers, record editors, and panels where a static heading is sufficient.

```jsx
<Window title="Q4 Planning Notes" />
```

The following example demonstrates a Window with a plain text title.

<demo metaUrl="dialogs/window/title-basic/func/" height="450"></demo>

## Managing Titlebar Actions

The KendoReact Window titlebar displays the built-in **Minimize**, **Maximize**, **Restore**, and **Close** buttons. The buttons that appear depend on the stage of the Window:

-   The **Minimize** and **Maximize** buttons appear in the `DEFAULT` stage.
-   The **Restore** button appears in the `MINIMIZED` and `FULLSCREEN` stages.
-   The **Close** button appears in every stage.

To hide a built-in button, set its [`minimizeButton`](slug:api_dialogs_windowprops#toc-minimizebutton), [`maximizeButton`](slug:api_dialogs_windowprops#toc-maximizebutton), [`restoreButton`](slug:api_dialogs_windowprops#toc-restorebutton), or [`closeButton`](slug:api_dialogs_windowprops#toc-closebutton) property to a component that returns `null`.

```jsx
const HiddenButton = () => null;

<Window minimizeButton={HiddenButton} maximizeButton={HiddenButton} />;
```

The following example hides the **Minimize** and **Maximize** buttons and keeps the **Close** button.

<demo metaUrl="dialogs/window/titlebar-actions/func/" height="450"></demo>

## Adding Icons and Custom Actions

The `title` property accepts a React node, so the titlebar can show more than plain text. Pass a component to add an icon, a status badge, or other custom markup next to the title text. The Window keeps the default action buttons in the titlebar.

```jsx
const TitleComponent = () => (
    <div>
        <SvgIcon icon={printIcon} /> Print this page
    </div>
);

<Window title={<TitleComponent />} />;
```

The following example demonstrates a Window with an icon in the titlebar.

<demo metaUrl="dialogs/window/title-component/func/" height="450"></demo>

To replace a built-in button with your own component, pass a component to its property. The Window passes the `onClick` handler and the current `stage` to the component, so the custom button can trigger the built-in behavior.

```jsx
const CustomCloseButton = (props) => (
    <Button fillMode="flat" onClick={props.onClick} aria-label="Close window">
        Done
    </Button>
);

<Window closeButton={CustomCloseButton} />;
```

To add buttons with your own commands at the bottom of the Window, see [Action Buttons](slug:actionbuttons_window).

## Hiding the Title Text

When the `title` property is not set, the Window displays a titlebar with the default action buttons but no title text. Use this layout when the window content serves as its own heading, such as a media preview or a form that starts with a visible heading.

<demo metaUrl="dialogs/window/title-no/func/" height="450"></demo>

## See Also

-   [Action Buttons](slug:actionbuttons_window)
-   [Learn about KendoReact Free](slug:getting_started_free_vs_premium)
-   [API Reference of the Window](slug:api_dialogs_windowprops)
