---
title: Removable Chip
description: 'Allow users to remove the KendoReact Chip by displaying the remove icon and handling the remove behavior.'
components: ['chip']
slug: remove_chip
position: 5
---

# Removable Chip

By default, the KendoReact Chip is not removable. Set [`removable`](slug:api_buttons_chipprops#toc-removable) to `true` to display its remove icon. When a user clicks the remove icon or presses `Delete` while a removable Chip has focus, the Chip triggers its remove behavior.

The following example removes a ChipList item when a user clicks the remove icon or presses `Delete` while the Chip has focus. It uses uncontrolled `defaultData`, so the ChipList updates its own data. For a standalone Chip, handle [`onRemove`](slug:api_buttons_chipprops#toc-onRemove) and update your application state.

<demo metaUrl="buttons/chip/remove/func/" height="130"></demo>

## Suggested Links

-   [Customizing the Remove Icon](slug:customization_chip#customizing-the-remove-icon)
-   [API Reference of the Chip](slug:api_buttons_chipprops)
-   [API Reference of the ChipList](slug:api_buttons_chiplistprops)
