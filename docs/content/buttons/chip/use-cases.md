---
title: Use Cases
description: 'Learn how to use the KendoReact Chip and ChipList components for input, choice, filter, and action scenarios.'
components: ['chip', 'chiplist']
slug: use_cases_chip
position: 4
tier: free
---

# Chip Use Cases

The Chip component can be used in different use cases as it provides a convenient option for displaying a complex piece of information in a compact form. It is especially useful for representing an entity which can be added or removed from a list, or as an action item.

## Input Chips

Input chips represent an attribute, text, or entity that users can add or remove dynamically. Use the [`removable`](slug:api_buttons_chipprops#toc-removable) property and the [`onRemove`](slug:api_buttons_chipprops#toc-onRemove) callback to manage the selected values.

The following example lets you add contacts through an AutoComplete and remove them from the Chip list.

<demo metaUrl="buttons/chip/use-cases/input/" height="195"></demo>

## Choice Chips

Choice chips are a group of multiple chip elements containing at least two options that can be selected by the user. Depending on the selection type (single, multiple, or none), different styling is applied to indicate the user preferences.

The following example shows the single, multiple, and no selection modes.

<demo metaUrl="buttons/chip/use-cases/choice/" height="340"></demo>

## Filter Chips

Filter chips represent filters for a collection and, typically, use tags or descriptive words to filter content. They are a good alternative to toggle buttons or checkboxes. Use a ChipList with `selection="multiple"` so users can apply several filters at the same time, and handle the [`onChange`](slug:api_buttons_chiplistprops#toc-onChange) event when the selection changes.

The following example filters the products in a Grid by the selected categories.

<demo metaUrl="buttons/chip/use-cases/filter/" height="400"></demo>

## Action Chips

Action chips appear in a set and can trigger an action, show progress or a confirmation that are related to the primary content. Use the Chip [`onClick`](slug:api_buttons_chipprops#toc-onClick) callback to respond when a user activates a chip. Use a Button when an action needs a persistent, consistent placement.

The following example displays action chips alongside primary content and shows a notification when you click an action.

<demo metaUrl="buttons/chip/use-cases/action/" height="300"></demo>

## Suggested Links

-   [API Reference of the Chip](slug:api_buttons_chipprops)
-   [API Reference of the ChipList](slug:api_buttons_chiplistprops)
