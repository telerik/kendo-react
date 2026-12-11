---
title: Keyboard Navigation
page_title: KendoReact AIPrompt Documentation | Keyboard Navigation
description: 'Get started with the KendoReact AIPrompt and learn about the accessibility support it provides through its keyboard navigation functionality.'
tags: telerik,kendoreact,accessibility,wai-aria,wcag,keyboard,navigation
slug: keyboard_navigation_ai-prompt
position: 110
components: ['aiprompt']
---

# Keyboard Navigation


## Keyboard Shortcuts


This section lists the keyboard shortcuts supported by the AI Prompt composite component.

### Prompt Suggestion Component


The expand header button and the suggestion list elements are included in the tab sequence.

| Shortcut | Behavior |
| -------- | -------- |
| `Tab` | Moves focus to the next focusable element. If pressed on the expand button, expand content list gets focused. |
| `Shift+Tab` | Moves focus to the next focusable element. If pressed on the expand content list, the expand button gets focused. |
| `Down Arrow` & `Up Arrow` | Only applicable for the expand content list. The arrow keys are used to navigate through the list items. |
| `Home` | Only applicable for the expand content list. Focuses the first item. |
| `End` | Only applicable for the expand content list. Focuses the last item. |
| `Enter` | Selects the suggestion. |

### Toolbar Component

[ToolBar  specification]({% slug keyboard_navigation_toolbar %})

### Card List Container

[CardList  specification]({% slug keyboard_navigation_card %})

### Card Component

[Card  specification]({% slug keyboard_navigation_card %})

### More Actions View - PanelBar Component

[PanelBar  specification]({% slug keyboard_navigation_panelbar %})



## See Also

* [Accessibility in KendoReact]({% slug overview_accessibilty %})
* [Accessibility Compliance and Keyboard Support in KendoReact]({% slug compliance_accessibilty %})
