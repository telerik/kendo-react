---
title: Appearance
description: 'Learn how to customize the size and fill mode of the KendoReact FloatingToolbar.'
components: ['floatingtoolbar']
slug: appearance_floatingtoolbar
position: 45
tier: premium
---

# Appearance

The FloatingToolbar lets you customize its size and fill mode.

-   [Size](#size)
-   [Fill Mode](#fill-mode)

The following example demonstrates the available appearance options of the FloatingToolbar.

<demo metaUrl="buttons/floatingtoolbar/appearance/" height="750"></demo>

## Size

To specify the size of the FloatingToolbar, use the [`size`]({% slug api_buttons_floatingtoolbarprops %}#toc-size) property.

The available size values are:

-   `small`
-   `medium`
-   `large`

If you do not set `size`, the currently applied theme controls the size.

The following example demonstrates the available `size` values side by side.

<demo metaUrl="buttons/floatingtoolbar/appearance/size/" height="250"></demo>

## Fill Mode

To set the fill mode of the Toolbar hosted inside the FloatingToolbar, use the [`fillMode`]({% slug api_buttons_floatingtoolbarprops %}#toc-fillmode) property.

The available fill-mode values are:

-   `solid`
-   `flat`
-   `outline`

If you do not set `fillMode`, the currently applied theme controls the fill mode.

> The FloatingToolbar forwards `fillMode` to its hosted Toolbar, but does not pass it to child tools. Set `fillMode` on each child Button to apply a fill mode to those buttons as well.

The following example applies each available `fillMode` value to the FloatingToolbar and its child tools.

<demo metaUrl="buttons/floatingtoolbar/appearance/fill-mode/" height="250"></demo>

## Suggested Links

-   [API Reference of the FloatingToolbar]({% slug api_buttons_floatingtoolbar %})
-   [API Reference of the FloatingToolbarProps]({% slug api_buttons_floatingtoolbarprops %})
