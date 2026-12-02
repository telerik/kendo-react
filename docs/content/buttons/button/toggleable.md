---
title: Toggleable Button
description: 'Configure a KendoReact Button to toggle between selected and unselected states, and manage its selection with React component state.'
components: ['button']
slug: toggleable_button
position: 4
---

# Toggleable Button

A toggleable Button lets users switch between selected and unselected states. To make a Button toggleable, set the [`togglable`](slug:api_buttons_buttonprops#toc-togglable) prop to `true`. The prop defaults to `false`.

The [`selected`](slug:api_buttons_buttonprops#toc-selected) prop sets the selected state. To control it from component state, update the value in the `onClick` handler:

```jsx
<Button togglable={true} selected={selected} onClick={() => setSelected(!selected)}>
    Toggle
</Button>
```

The following example demonstrates toggleable Buttons in different fill modes.

<demo metaUrl="buttons/button/toggle/func/" height="300"></demo>

## Suggested Links

-   [API Reference of the Button](slug:api_buttons_buttonprops)
-   [Disabled Button](slug:disabled_button)
-   [Icon Options](slug:icons_button)
-   [Appearance](slug:appearance_button)
