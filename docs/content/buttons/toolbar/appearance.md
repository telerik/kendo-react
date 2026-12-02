---
title: Appearance
description: 'Change the appearance of KendoReact Toolbar in a React project.'
components: ['toolbar']
slug: appearance_toolbar
position: 3
---

# Appearance

The Toolbar has appearance options for its size and fill mode. Both properties default to `undefined`, so the active Kendo theme determines their rendered appearance.

Apart from the default vision of the Toolbar, these alternative styling options enable you to configure each individual aspect of the appearance of a Toolbar.

-   [Size](#size)
-   [Fill Mode](#fill-mode)

The following example demonstrates all the available appearance options of the Toolbar in a single, configurable demo.

<demo metaUrl="buttons/toolbar/appearance/func/" height="200"></demo>

## Size

The KendoReact Toolbar enables you to configure its padding by using the [`size`](slug:api_buttons_toolbarprops#toc-size) property.

The [`size`](slug:api_buttons_toolbarprops#toc-size) option supports the following values:

-   `small`
-   `medium`
-   `large`

The following example demonstrates how to set the size of the Toolbar.

<demo metaUrl="buttons/toolbar/size/" height="210"></demo>

## Fill Mode

The Toolbar allows you to set its fill mode by using the [`fillMode`](slug:api_buttons_toolbarprops#toc-fillMode) property.

The [`fillMode`](slug:api_buttons_toolbarprops#toc-fillMode) option supports the following values:

-   `solid`
-   `flat`
-   `outline`

> The `fillMode` property only affects the Toolbar and does not propagate to its [tools](slug:content_toolbar). Set the `fillMode` of each tool individually.

The following example demonstrates how to define the fill mode of the Toolbar, applied to the Toolbar alone or to both the Toolbar and its tools.

<demo metaUrl="buttons/toolbar/fill-mode/" height="800"></demo>

## Suggested Links

-   [API Reference of the ToolbarProps](slug:api_buttons_toolbarprops)
