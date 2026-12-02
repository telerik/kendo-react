---
title: Events
description: 'Handle focus, blur, click, item-selection, keyboard, and popup callbacks on the KendoReact FloatingActionButton.'
components: ['floatingactionbutton']
slug: events_floatingactionbutton
position: 9
---

# FloatingActionButton Events

The KendoReact FloatingActionButton emits a number of events which enable you to control its behavior upon user interaction.

When you do not provide `items`, clicking the main button calls the `onClick` handler. When you provide `items`, clicking the main button toggles the popup instead, and selecting an enabled item calls the `onItemClick` handler. The popup callbacks notify your code when clicking the main button, selecting an item, or moving focus away from the FloatingActionButton changes the popup state.

Interact with the FloatingActionButton to see the emitted events logged in the following example.

<demo metaUrl="buttons/floatingactionbutton/events/func/" height="360"></demo>

## Suggested Links

-   [API Reference of the FloatingActionButton](slug:api_buttons_floatingactionbutton)
-   [API Reference of the FloatingActionButtonProps](slug:api_buttons_floatingactionbuttonprops)
