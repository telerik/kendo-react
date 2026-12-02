---
title: Styling
description: 'Apply custom CSS classes to the group, the main button, and the arrow button of the KendoReact SplitButton in React projects.'
components: ['splitbutton']
slug: styling_splitbutton
position: 7
---

# SplitButton Styling

The SplitButton allows you to change the appearance of its group, main button, and arrow button depending on the specific project requirements.

The SplitButton supports the following options for styling its appearance:

-   [`className`](slug:api_buttons_splitbuttonprops#toc-className)&mdash;Applies a CSS class to the SplitButton group.
-   [`buttonClass`](slug:api_buttons_splitbuttonprops#toc-buttonClass)&mdash;Applies a CSS class to the main button.

The classes are added to the rendered elements and do not replace their built-in classes. The arrow button has no dedicated class prop. To style it, target its `.k-split-button-arrow` class with a selector scoped to `className`.

The following example styles the main button of one SplitButton with `buttonClass`, and the group and arrow button of another SplitButton with `className`.

<demo metaUrl="buttons/splitbutton/appearance/custom-styles/func/" height="240"></demo>

## Suggested Links

-   [API Reference of the SplitButton](slug:api_buttons_splitbuttonprops)
-   [Appearance](slug:appearance_splitbutton)
-   [Customization](slug:customization_splitbutton)
-   [Icon Options](slug:icons_splitbutton)
