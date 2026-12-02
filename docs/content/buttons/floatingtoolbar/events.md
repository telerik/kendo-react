---
title: Events
description: 'Learn how to use the events exposed by the KendoReact FloatingToolbar.'
components: ['floatingtoolbar']
slug: events_floatingtoolbar
position: 70
tier: premium
---

# Events

The FloatingToolbar fires events in response to dragging, programmatic moves, and resizing of the hosted Toolbar.

## Drag Events

The FloatingToolbar exposes the following events for drag and position changes:

-   [`onDragStart`]({% slug api_buttons_floatingtoolbarprops %}#toc-ondragstart)&mdash;Fires when a pointer drag or the keyboard Move mode begins. The event is cancelable through `event.preventDefault()`.
-   [`onMove`]({% slug api_buttons_floatingtoolbarprops %}#toc-onmove)&mdash;Fires whenever the position of the FloatingToolbar changes as a result of a pointer drag, the keyboard Move mode, or the `setPosition` method.
-   [`onDragEnd`]({% slug api_buttons_floatingtoolbarprops %}#toc-ondragend)&mdash;Fires when a pointer drag ends or the keyboard Move mode exits.

Each event includes the `top` and `left` coordinates of the FloatingToolbar for that stage of the interaction. The `onDragStart` event reports the starting position, `onMove` reports the updated positions, and `onDragEnd` reports the final position. The `drag` flag is `true` for pointer moves and `false` for keyboard Move mode or programmatic `setPosition` calls.

The following example logs drag start, end, and position changes. Drag the toolbar to see the event entries.

<demo metaUrl="buttons/floatingtoolbar/events/" height="400"></demo>

## Resize Event

The [`onResize`]({% slug api_buttons_floatingtoolbarprops %}#toc-onresize) event is forwarded from the hosted Toolbar and fires when a window resize changes the Toolbar's dimensions. The event includes the hosted Toolbar's `offsetWidth` and `offsetHeight`.

## Canceling a Drag Operation

Call `event.preventDefault()` in the `onDragStart` handler to cancel the operation. When canceled, neither `onMove` nor `onDragEnd` fires for that interaction.

The following demo lets you lock the toolbar to prevent repositioning. Click **Lock** and try to drag the handle or enter the keyboard Move mode to see that the toolbar does not move. Click **Unlock** to enable movement again.

<demo metaUrl="buttons/floatingtoolbar/events/cancel-drag/" height="220"></demo>

## Suggested Links

-   [API Reference of the FloatingToolbar]({% slug api_buttons_floatingtoolbar %})
-   [API Reference of the FloatingToolbarProps]({% slug api_buttons_floatingtoolbarprops %})
-   [Dragging]({% slug dragging_floatingtoolbar %})
