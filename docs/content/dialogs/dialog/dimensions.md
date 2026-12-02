---
title: Dimensions
description: 'Specify the width and height of the KendoReact Dialog in React projects.'
components: ["dialog"]
slug: dimensions_dialog
position: 4
---

# Dimensions

The KendoReact Dialog allows you to specify its width and height.

To define the dimensions of the Dialog, set its [`width`](slug:api_dialogs_dialogprops#toc-width) and [`height`](slug:api_dialogs_dialogprops#toc-height) props. For content that varies, use [`minWidth`](slug:api_dialogs_dialogprops#toc-minwidth) to set the narrowest size the Dialog can have instead of fixing the width.

Use numbers for pixels or strings with CSS units, such as `"50%"`, for relative sizes. If you omit a dimension, the Dialog leaves it unset rather than applying an inline size.

The following example sets the Dialog width to 200 pixels and its height to 250 pixels.

<demo metaUrl="dialogs/dialog/dimensions/func/" height="450"></demo>

## Suggested Links

-   [API Reference of the Dialog](slug:api_dialogs_dialog)
