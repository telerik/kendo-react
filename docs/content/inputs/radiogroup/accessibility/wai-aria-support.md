---
title: Wai-Aria Support
page_title: KendoReact RadioGroup Documentation | RadioGroup  Accessibility
description: 'Get started with the KendoReact RadioGroup and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.1.'
tags: telerik,kendoreact,accessibility,wai-aria,wcag
slug: accessibility_radiogroup
position: 100
components: ['radiogroup']
---

# RadioGroup Accessibility



Out of the box, the Kendo React RadioGroup provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.


The RadioGroup is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the [keyboard navigation](#keyboard-navigation) for its `component` role, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA


This section lists the selectors, attributes, and behavior patterns supported by the component and its composite elements, if any.

| Selector | Attribute | Usage |
| -------- | --------- | ----- |
| `.k-radio-list` | `role=radiogroup` | Announces the `radiogroup` role of the element. |
| `.k-radio-item` | `role=none` | Due to issues with nested items, forces a no-role state. |
| `.k-radio` | `readonly` or `aria-readonly` | The attribute is rendered only when the radio button is read-only. |
|  | `aria-invalid=true` | The attribute is rendered only when the radio button is in a `form` HTML element and announces the invalid state of the component. |
| `.k-disabled > .k-radio` | `disabled` or `aria-disabled` | The attribute is rendered only when the radio button is disabled. |

## Resources

[WAI-ARIA Radio Group Specification](https://www.w3.org/TR/wai-aria-1.2/#radiogroup)

[WAI-ARIA Authoring Practices: Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radiobutton/)

## Section 508


The RadioGroup is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing


The RadioGroup has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers


The RadioGroup has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |



## Keyboard Navigation

For more details about the RadioGroup component's keyboard navigation, refer to the article on [keyboard navigation in the RadioGroup component]({% slug keyboard_navigation_radiogroup %}).

## See Also
* [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)

* [Accessibility in KendoReact]({% slug overview_accessibilty %})
* [Accessibility Compliance and Keyboard Support in KendoReact]({% slug compliance_accessibilty %})
