---
title: Icon Options
description: 'Display SVG icons, font icons, icon classes, images, or start and end icons inside the KendoReact Button in React projects.'
components: ['button']
slug: icons_button
position: 3
tag: updated
release_tag: Q4 2026
---

# Button Icon Options

You can enhance the textual content of the Button by displaying SVG icons, font icons, or images.

The Button provides the following options to set an image or icon inside the component:

-   Using the [built-in KendoReact icons]({% slug icons %}). The built-in icons are applied through the [`icon`]({% slug api_buttons_buttonprops %}#toc-icon) property and displayed as a background for the Button. To see the full list of the web font icons in KendoReact, refer to the article on [`styles and layout`]({% slug icons %}).
-   Adding image icons. They are applied through the [`imageUrl`]({% slug api_buttons_buttonprops %}#toc-imageurl) property of the component.
-   Adding FontAwesome and other font icons. They are implemented by setting the required third-party CSS classes through the [`iconClass`]({% slug api_buttons_buttonprops %}#toc-iconclass) property.
-   Adding React content before and after the Button content with [`prefix`](slug:api_buttons_buttonprops#prefix) and [`suffix`](slug:api_buttons_buttonprops#suffix).

> Use `prefix` and `suffix` with non-interactive content, such as [SVGIcon](slug:api_common_svgicon), text, or small [span](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/span) elements.

To display an SVG icon, set the [`svgIcon`](slug:api_buttons_buttonprops#toc-svgicon) property of the Button to the necessary [`SVGIcon`](slug:api_common_svgicon).

```tsx
import { gearIcon } from '@progress/kendo-svg-icons';

<Button svgIcon={gearIcon} />;
```

The following example demonstrates Buttons with default and variant SVG icons.

<demo metaUrl="buttons/button/icons/svg/" height="180"></demo>

To render a `solid`, `outline`, or `duotone` variant, pass a [`SvgIcon`](slug:api_common_svgicon) component through [`prefix`](slug:api_buttons_buttonprops#prefix) or [`suffix`](slug:api_buttons_buttonprops#suffix). The [`fillMode`](slug:appearance_button#fill-mode) property styles the Button container and does not change the SVG glyph.

The following snippet renders a Button with the solid variant of an SVG icon:

```tsx
import { Button } from '@progress/kendo-react-buttons';
import { SvgIcon } from '@progress/kendo-react-common';
import { starIcon } from '@progress/kendo-svg-icons';

<Button prefix={<SvgIcon icon={starIcon} variant="solid" />}>Solid</Button>;
```

> SVG icon variants require `@progress/kendo-svg-icons` version 5.0.0 or later. If an icon does not provide the requested variant, its default content is rendered.

## Font Icons

To display a Font icon inside the Button:

1. [Load the font icons in your project](https://www.telerik.com/design-system/docs/foundation/iconography/font-icons/#usage) so that the icon renders as expected.
2. Depending on the font icons library, you can set the:
    - [`icon`](slug:api_buttons_buttonprops#toc-icon) property to a font icon in the Kendo UI theme.
        ```tsx
        <Button icon="calendar">Events</Button>
        ```
    - [`iconClass`](slug:api_buttons_buttonprops#toc-iconclass) property to a third-party font icon library (such as [FontAwesome](https://fontawesome.com/)).
        ```tsx
        <Button iconClass="fa fa-heart" />
        ```

The following example demonstrates how to set the `icon` property of the Button.

<demo metaUrl="buttons/button/icons/icon/" height="180"></demo>

The following example demonstrates how to set the `iconClass` property of the Button.

<demo metaUrl="buttons/button/icons/iconClass/" height="180"></demo>

## Image URL

To display an image from a URL, set the [`imageUrl`](slug:api_buttons_buttonprops#toc-imageurl) property of the Button.

```tsx
<Button imageUrl="https://demos.telerik.com/kendo-ui/content/shared/icons/sports/golf.png">Golf</Button>
```

The following example demonstrates the `imageUrl` property of the Button in action.

<demo metaUrl="buttons/button/icons/imageurl/" height="180"></demo>

## Prefix and Suffix Content

Use [`prefix`](slug:api_buttons_buttonprops#prefix) and [`suffix`](slug:api_buttons_buttonprops#suffix) to pass React content before and after the normal Button content.
These properties replace the former `startIcon` and ReactNode `endIcon` properties.
The prefix appears before the leading icon, and the suffix appears after any trailing icon.

The following example demonstrates how to set the `prefix` and `suffix` props of the Button.

<demo metaUrl="buttons/button/icons/startendicons/" height="180"></demo>

## End Icon

To display an icon after the Button text, use the following props:

-   [`endSvgIcon`](slug:api_buttons_buttonprops#endsvgicon)—Sets an SVG icon after the Button text.
-   [`endIcon`](slug:api_buttons_buttonprops#endicon)—Sets a font icon from the Kendo UI theme after the Button text. To render font icons, [set the icon type to `font`](slug:font_svg_migration#toc-continue-using-font-icons).

You can combine a trailing icon with the existing [`svgIcon`](slug:api_buttons_buttonprops#svgicon) or [`icon`](slug:api_buttons_buttonprops#icon) prop. The `prefix` and `suffix` props let you add custom React content before and after the Button content. Content renders in this order: `prefix`, leading icon, text, trailing icon, `suffix`.

The following example demonstrates how to set an SVG icon and a font icon after the Button text, combine an end icon with a leading icon, and use end icons in a ButtonGroup.

<demo metaUrl="buttons/button/icons/end-icon/" height="180"></demo>

## Suggested Links

-   [API Reference of the Button](slug:api_buttons_buttonprops)
-   [Toggleable Button](slug:toggleable_button)
-   [Disabled Button](slug:disabled_button)
-   [Integration with Styled Components](https://www.telerik.com/kendo-react-ui/components/knowledge-base/styled-components)
