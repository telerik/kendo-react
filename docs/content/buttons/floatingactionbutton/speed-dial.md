---
title: Speed Dial
description: 'Show related actions in the form of a speed dial using KendoReact Floating Action Button in React projects.'
components: ['floatingactionbutton']
slug: speedial_floatingactionbutton
position: 5
---

# FloatingActionButton Speed Dial

The FloatingActionButton can display a speed dial, which is a stack of related actions that opens when users click the button. Set the [`items`](slug:api_buttons_floatingactionbuttonprops#toc-items) property to provide the actions.

The following demo shows a speed dial with custom-rendered contact items.

<demo metaUrl="buttons/floatingactionbutton/items/custom-rendering/func/" height="270"></demo>

## Animation

The speed dial opens its item list in a popup. By default, the popup animates when the speed dial opens and closes. To disable the animation, set the [`animate`](slug:api_buttons_floatingactionbuttonpopupsettings#toc-animate) field of the [`popupSettings`](slug:api_buttons_floatingactionbuttonprops#toc-popupSettings) property to `false`.

To control the animation speed, set `animate` to an object and specify `openDuration` and `closeDuration` in milliseconds.

The following demo lets you toggle the popup animation and adjust the open and close durations.

<demo metaUrl="buttons/floatingactionbutton/speed-dial/animation/" height="270"></demo>

## Overlay

Use the [`modal`](slug:api_buttons_floatingactionbuttonprops#modal) property when the speed dial should separate its actions from the rest of the page. The FloatingActionButton then renders an overlay beneath the button and its dial items, preventing the underlying content from competing with the open action list. To style the overlay, use the [`overlayStyle`](slug:api_buttons_floatingactionbuttonprops#toc-overlayStyle) property.

The following demo lets you toggle the overlay.

<demo metaUrl="buttons/floatingactionbutton/speed-dial/overlay/" height="270"></demo>

## Suggested Links

-   [FloatingActionButton Data Binding](slug:databinding_floatingactionbutton)
-   [FloatingActionButton Customization](slug:customization_floatingactionbutton)
-   [FloatingActionButton Events](slug:events_floatingactionbutton)
-   [API Reference of the FloatingActionButton](slug:api_buttons_floatingactionbutton)
-   [API Reference of the FloatingActionButtonProps](slug:api_buttons_floatingactionbuttonprops)
