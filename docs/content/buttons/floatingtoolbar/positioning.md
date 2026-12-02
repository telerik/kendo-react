---
title: Positioning
description: 'Learn how to anchor the KendoReact FloatingToolbar to a target element, place it within a container, and control its spacing.'
components: ['floatingtoolbar']
slug: positioning_floatingtoolbar
position: 20
tier: premium
---

# Positioning

The FloatingToolbar provides two positioning modes: anchored and free. In both modes, it keeps its position in sync with the anchor or container while the page scrolls or resizes.

The following sections describe how to position the FloatingToolbar and control its behavior:

<Row>
  <Column count={[24,12,12]} style={{marginBottom: "1rem"}}>
    <Component className="tile" href="#toc-anchored-mode">
      <ComponentTitle>Anchored Mode</ComponentTitle>
      <ComponentDescription>Position the component relative to a target element.</ComponentDescription>
    </Component>
  </Column>
  <Column count={[24,12,12]} style={{marginBottom: "1rem"}}>
    <Component className="tile" href="#toc-free-position-mode">
      <ComponentTitle>Free-Position Mode</ComponentTitle>
      <ComponentDescription>Align the component within the page.</ComponentDescription>
    </Component>
  </Column>
  <Column count={[24,12,12]} style={{marginBottom: "1rem"}}>
    <Component className="tile" href="#toc-controlling-visibility">
      <ComponentTitle>Controlling Visibility</ComponentTitle>
      <ComponentDescription>Show and hide the component, for example, on text selection.</ComponentDescription>
    </Component>
  </Column>
  <Column count={[24,12,12]} style={{marginBottom: "1rem"}}>
    <Component className="tile" href="#toc-setting-the-margin">
      <ComponentTitle>Setting the Margin</ComponentTitle>
      <ComponentDescription>Control the gap to the anchor or the inset from the page edge.</ComponentDescription>
    </Component>
  </Column>
</Row>

## Anchored Mode

To position the FloatingToolbar relative to a target element, set the [`anchor`]({% slug api_buttons_floatingtoolbarprops %}#toc-anchor) property to a reference of that element. Use the [`position`]({% slug api_buttons_floatingtoolbarprops %}#toc-position) property to specify the preferred side of the anchor on which the component renders.

The available `position` values are:

-   `top` (default)
-   `bottom`
-   `left`
-   `right`

If the preferred side does not have enough space, collision handling flips the component automatically. The FloatingToolbar also follows the anchor while the page scrolls or the viewport resizes.

The following example demonstrates a rich-text editor toolbar anchored to a highlighted phrase in a sample document. Use the configurator to change the `position` value.

<demo metaUrl="buttons/floatingtoolbar/positioning/" height="400"></demo>

## Free-Position Mode

When no `anchor` is set, the FloatingToolbar renders in free-position mode and aligns to the page according to the [`containerAlign`]({% slug api_buttons_floatingtoolbarprops %}#toc-containeralign) property.

The `containerAlign` property accepts `horizontal` and `vertical` keys. Its default value is `{ horizontal: 'center', vertical: 'top' }`.

The available `horizontal` values are:

-   `left`
-   `center` (default)
-   `right`

The available `vertical` values are:

-   `top` (default)
-   `center`
-   `bottom`

The following example demonstrates how `containerAlign` positions the FloatingToolbar on the page. Use the configurator to change the `horizontal` and `vertical` values.

<demo metaUrl="buttons/floatingtoolbar/free-positioning/" height="320"></demo>

## Controlling Visibility

To show and hide the component, render the FloatingToolbar conditionally, for example, only while a text selection exists. When you render the component, set the `anchor` property to an element that matches the current selection.

The following example displays the FloatingToolbar above a text selection. Select a portion of the text to show the component. Clear the selection to hide it.

<demo metaUrl="buttons/floatingtoolbar/visibility/" height="320"></demo>

## Setting the Margin

Use the [`margin`]({% slug api_buttons_floatingtoolbarprops %}#toc-margin) property to control the spacing of the FloatingToolbar. In anchored mode, `margin` sets the gap between the FloatingToolbar and the anchor. In free-position mode, `margin` sets the inset from the page edge.

The following example demonstrates how increasing the `margin` value insets a bottom-aligned FloatingToolbar from the bottom edge of the page.

<demo metaUrl="buttons/floatingtoolbar/margin/" height="350"></demo>

## Suggested Links

-   [API Reference of the FloatingToolbar]({% slug api_buttons_floatingtoolbar %})
-   [API Reference of the FloatingToolbarProps]({% slug api_buttons_floatingtoolbarprops %})
-   [Dragging]({% slug dragging_floatingtoolbar %})
