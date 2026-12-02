---
title: Selection
description: 'Control the selected state of the KendoReact Chip by using the selected property and toggling it on click.'
components: ['chip']
slug: selection_chip
position: 4
---

# Chip Selection

The Chip visually shows whether users have selected it. Use the Chip [`selected`](slug:api_buttons_chipprops#toc-selected) property to control its selected state by setting the property to `true` or `false`.

To let users toggle the state, update the `selected` prop in the [`onClick`](slug:api_buttons_chipprops#toc-onclick) handler. To manage the selection of several Chips together, place them in a ChipList. For more information, see [ChipList Selection Mode](slug:selectionmode_chiplist).

The following example demonstrates how to toggle the selected state when the user clicks the Chip.

<demo metaUrl="buttons/chip/selection/" height="120"></demo>

## Suggested Links

-   [Customizing the Select Icon](slug:customization_chip#customizing-the-select-icon)
-   [ChipList Selection Mode](slug:selectionmode_chiplist)
-   [Chip Events](slug:events_chip)
-   [API Reference of the Chip](slug:api_buttons_chipprops)
