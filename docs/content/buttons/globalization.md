---
title: Globalization
description: 'Globalize the KendoReact Buttons in React projects by adapting to specific cultures, loading translated messages, or using the RTL support.'
components: ["button", "buttongroup", "chip", "chiplist", "dropdownbutton", "floatingactionbutton", "floatingtoolbar", "speechtotextbutton", "splitbutton", "toolbar"]
slug: rtl_buttons
position: 80
---

# Globalization

Globalization combines message localization with adaptation to specific cultures.

For more information on globalization in KendoReact, see the [overview article](slug:overview_globalization) and the [globalization support article](slug:l10nsupport_l10n).

## Internationalization

The internationalization process applies specific culture formats to a web application.

For more information, refer to:

-   [KendoReact documentation on internationalization](slug:overview_intl)
-   [kendo-intl (the base Internationalization package on GitHub)](https://github.com/telerik/kendo-intl)

## Messages

The FloatingToolbar supports the localization of its messages by utilizing the [KendoReact Internationalization package]({% slug overview_intl %}). The rest of the Buttons do not provide built-in translated messages.

The following table lists the built-in message key and its default value.

| Message Key                       | Default Value        |
| :-------------------------------- | :------------------- |
| `floatingToolbar.dragHandleLabel` | `Drag to reposition` |

## Right-to-Left Support

The following example demonstrates how to use RTL support with the Buttons.

<demo metaUrl="buttons/globalization/rtl/func/" height="450"></demo>

## Suggested Links

-   [Globalization](slug:overview_globalization)
-   [Internationalization](slug:overview_intl)
-   [Localization](slug:localization_intl)
