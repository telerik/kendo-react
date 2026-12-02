---
title: Controlled Mode
description: 'Learn how to use the KendoReact SegmentedControl in controlled and uncontrolled modes by using the value and defaultValue props.'
components: ['segmentedcontrol']
slug: controlled_segmentedcontrol
position: 3
---

# SegmentedControl Controlled Mode

The SegmentedControl supports both **controlled** and **uncontrolled** usage:

-   In **controlled mode**, the [`value`](slug:api_buttons_segmentedcontrolprops#toc-value) prop determines the selected item, and the parent updates it in response to [`onChange`](slug:api_buttons_segmentedcontrolprops#toc-onchange).
-   In **uncontrolled mode**, [`defaultValue`](slug:api_buttons_segmentedcontrolprops#toc-defaultvalue) sets the initial selection, and the component manages later selection changes.

## Controlling the Value

Set the [`value`](slug:api_buttons_segmentedcontrolprops#toc-value) prop to a string that matches an item's [`value`](slug:api_buttons_segmenteditemprops#toc-value). The matching item appears selected. When a user selects a different item, [`onChange`](slug:api_buttons_segmentedcontrolprops#toc-onchange) receives the new string. Clicking the selected item does not call the callback. If no item matches `value`, no item is selected.

In controlled mode, update `value` in the callback. If the parent does not update the prop, the component continues to show the selection represented by its current value.

The following demo updates the parent value in response to each selection:

<demo metaUrl="buttons/segmentedcontrol/controlled/" height="200"></demo>

## Default Value

Set [`defaultValue`](slug:api_buttons_segmentedcontrolprops#toc-defaultvalue) to a string that matches an item's [`value`](slug:api_buttons_segmenteditemprops#toc-value) to choose the initial selection. The component reads it on initial render and manages later selections internally. Changing `defaultValue` afterward has no effect. If you omit both `value` and `defaultValue`, no item is selected initially.

The following demo sets the initial selection with `defaultValue`:

<demo metaUrl="buttons/segmentedcontrol/default-value/" height="200"></demo>

## Suggested Links

-   [Data Binding](slug:items_segmentedcontrol)
-   [SegmentedControl Overview](slug:overview_segmentedcontrol)
-   [Appearance](slug:appearance_segmentedcontrol)
-   [Customization](slug:customization_segmentedcontrol)
-   [API Reference of the SegmentedControl](slug:api_buttons_segmentedcontrolprops)
