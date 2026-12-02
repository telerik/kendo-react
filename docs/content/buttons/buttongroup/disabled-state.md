---
title: Disabled State
description: 'Learn how to disable the whole KendoReact ButtonGroup or a single button in it so that users cannot interact with it.'
components: ['buttongroup']
slug: disabledstate_buttongroup
position: 3
---

# ButtonGroup Disabled State

The ButtonGroup is enabled by default. Set the [`disabled`](slug:api_buttons_buttongroupprops#toc-disabled) prop of the ButtonGroup to `true` to disable the whole group of buttons. In this case, all underlying buttons are disabled regardless of their own `disabled` prop.

To disable a specific button, set its own `disabled` prop to `true` and leave the `disabled` prop of the ButtonGroup undefined.

The following example demonstrates how to disable the whole ButtonGroup and a single button.

<demo metaUrl="buttons/buttongroup/disabled/func/" height="300"></demo>

## Suggested Links

-   [API Reference of the ButtonGroup](slug:api_buttons_buttongroupprops)
