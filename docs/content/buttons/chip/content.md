---
title: Content Setup
description: 'Set the text and icons of the KendoReact Chip and render custom React elements as its content in React projects.'
components: ['chip']
slug: content_chip
position: 2
---

# Chip Content Setup

The Chip allows you to set its textual content and icons according to the specific project requirements.

>tip To learn how to display an icon in the Chip, check out the [Icon Options](slug:icons_chip) article.

To configure the Chip textual content, use any of the following approaches:

-   [Pass a string](#setting-the-text)
-   [Define custom content](#defining-custom-content)

## Setting the Text

Setting the [`text`](slug:api_buttons_chipprops#toc-text) property is the basic way to display a chunk of text in the Chip. The text that you pass represents the rendered content of the component.

The following example displays removable Chips that render a string.

<demo metaUrl="buttons/chip/string/" height="180"></demo>

## Defining Custom Content

When a text label is not enough, render custom React elements inside the Chip through its [`children`](slug:api_buttons_chipprops#toc-children). When you provide `children`, the Chip renders them instead of the `text` value.

The following example renders custom elements inside each Chip.

<demo metaUrl="buttons/chip/customization/custom-content/func/" height="180"></demo>

## Suggested Links

-   [Chip Customization](slug:customization_chip)
-   [Removable Chip](slug:remove_chip)
-   [API Reference of the Chip](slug:api_buttons_chipprops)
-   [API Reference of the ChipList](slug:api_buttons_chiplistprops)
