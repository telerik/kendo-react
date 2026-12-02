---
title: Overview
description: 'Learn how to display contextual actions near an anchor element or within a container with the KendoReact FloatingToolbar.'
components: ['floatingtoolbar']
slug: overview_floatingtoolbar
position: 10
tier: premium
---

# FloatingToolbar Overview

The KendoReact FloatingToolbar is a popup-based container for contextual Toolbar actions. You can anchor it to a target element or position it within a container. This lets you place actions near selected text, a canvas object, an image, or an active call. Your application controls when the FloatingToolbar appears and which tools it contains, so it can reflect the active selection or task.

The FloatingToolbar is part of the [kendo-react-buttons NPM package](https://www.npmjs.com/package/@progress/kendo-react-buttons). It is a premium component and requires a commercial license. For more details, see the [Buttons overview]({% slug overview_buttons %}) and the [My License]({% slug my_license %}) page.

<CtaPanelOverview></CtaPanelOverview>

The following example demonstrates the FloatingToolbar anchored to selected text. It appears when you select part of the description and provides quick access to the text formatting tools.

<demo metaUrl="buttons/floatingtoolbar/overview/" height="855"></demo>

## Key Features

-   [Positioning]({% slug positioning_floatingtoolbar %})&mdash;Anchor the FloatingToolbar to a target or free-position it on the page, with collision handling and configurable spacing.
-   [Visibility]({% slug positioning_floatingtoolbar %}#toc-controlling-visibility)&mdash;Render the FloatingToolbar only while its context is active, such as when a text selection exists.
-   [Toolbar Composition]({% slug overview_toolbar %})&mdash;Use the existing Toolbar item model and controls inside the FloatingToolbar.
-   [Dragging]({% slug dragging_floatingtoolbar %})&mdash;Reposition the FloatingToolbar within the viewport by pointer or keyboard Move mode, or use `setPosition` in free-position mode.
-   [Responsive FloatingToolbar]({% slug responsive_floatingtoolbar %})&mdash;Use built-in horizontal scrolling to keep overflowing tools on one row when space is limited.
-   [Appearance]({% slug appearance_floatingtoolbar %})&mdash;Customize the size and fill mode of the FloatingToolbar.
-   [Events]({% slug events_floatingtoolbar %})&mdash;Respond to drag, move, and resize interactions.
-   [Keyboard Navigation]({% slug keyboard_navigation_floatingtoolbar %})&mdash;Navigate the FloatingToolbar with the same keyboard shortcuts as the Toolbar, plus a keyboard Move mode for dragging.
-   [Accessibility]({% slug accessibility_floatingtoolbar %})&mdash;Use the FloatingToolbar with screen readers and WAI-ARIA attributes.

The FloatingToolbar composes the existing [Toolbar]({% slug overview_toolbar %}) with [Popup]({% slug overview_popup %}) instead of reimplementing the toolbar. As a result, the full Toolbar item model works unchanged inside it: `ToolbarItem`, `ToolbarSeparator`, `ToolbarSpacer`, `Button`, `ButtonGroup`, `DropDownButton`, and `SplitButton`.

## Suggested Links

-   [API Reference of the FloatingToolbar]({% slug api_buttons_floatingtoolbar %})
-   [API Reference of the FloatingToolbarProps]({% slug api_buttons_floatingtoolbarprops %})
