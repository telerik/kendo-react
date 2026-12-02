---
title: Dragging
description: 'Learn how to let users reposition the KendoReact FloatingToolbar by dragging its handle or by using the keyboard.'
components: ['floatingtoolbar']
slug: dragging_floatingtoolbar
position: 30
tier: premium
---

# Dragging

The FloatingToolbar provides an optional drag mode that lets users reposition the component within the viewport. This is useful for design tools, PDF viewers, and other applications where users must park the toolbar anywhere over the workspace.

## Enabling Drag

To enable dragging, set the [`draggable`]({% slug api_buttons_floatingtoolbarprops %}#toc-draggable) property to `true`. The FloatingToolbar then renders a dedicated drag handle in front of the hosted tools. Users can reposition the component with the pointer, or press `M` to enter the keyboard Move mode, move the component with the arrow keys, and press `Enter` to commit the new position. Pressing `Escape` restores the position from before Move mode began.

The viewport always bounds the drag position, and you cannot configure this behavior.

The following example demonstrates pointer and keyboard repositioning with `draggable` enabled. It displays the current position and the position where the last drag ended.

<demo metaUrl="buttons/floatingtoolbar/drag/" height="400"></demo>

## Setting the Position Programmatically

Use the `setPosition` method of the [FloatingToolbarHandle]({% slug api_buttons_floatingtoolbarhandle %}) to move the component in free-position mode. Attach a ref to the FloatingToolbar to access the handle. The explicit position overrides `containerAlign` until the component is remounted or the `anchor` property changes.

The following example uses a Button to move the FloatingToolbar to specific coordinates on the page.

<demo metaUrl="buttons/floatingtoolbar/programmatic-position/" height="260"></demo>

## Suggested Links

-   [API Reference of the FloatingToolbar]({% slug api_buttons_floatingtoolbar %})
-   [API Reference of the FloatingToolbarProps]({% slug api_buttons_floatingtoolbarprops %})
-   [Events]({% slug events_floatingtoolbar %})
