---
title: Getting Started
description: 'Get started with the Buttons package by KendoReact and learn how to use the Button components in React projects.'
slug: getstarted_buttons
position: 2
components: ['button', 'buttongroup', 'chip', 'chiplist', 'dropdownbutton', 'floatingactionbutton', 'floatingtoolbar', 'speechtotextbutton', 'splitbutton', 'toolbar', 'segmentedcontrol', 'smartpastebutton']
---

# Getting Started with the KendoReact Buttons

This guide provides essential information about using the KendoReact Buttons package&mdash;you will learn how to install the Buttons package, add a Button component to your project, and style the component.

<CtaPanelOverview></CtaPanelOverview>

After completing this guide, you will be able to reproduce the following example.

{% meta height:250 %}
{% embed_file get-started/func/app.tsx preview %}
{% embed_file get-started/func/main.tsx %}
{% endmeta %}

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using the following command:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](slug://getting_started).

> tip You can accelerate your Buttons journey with the [KendoReact Agentic UI Generator](slug:agentic_ui_generator_getting_started) and the [Component Assistant prompts](slug:agentic_ui_generator_prompt_library#component-assistant).

## Install the Component

The KendoReact Buttons package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-buttons) and can be installed using the npm package manager.

To install the Buttons package along with its [dependencies](#kendoreact-button-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-buttons @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the Buttons npm package, import the desired components in the React App. This guide shows how to add the Button.

Place the `import` statement in the App component file of your React project (for example, `src/App.tsx`):

```tsx
import { Button } from '@progress/kendo-react-buttons';
```

1. After installing the Buttons package and importing the components, add the Button tags to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    <Button>My Button</Button>
    ```

1. Optionally, handle the `onClick` event by adding a `ButtonContainer` and then defining the action that occurs when the Button generates the `onClick` event.

    ```tsx
    const ButtonContainer = () => {
        const handleButtonClick = () => {
            console.log('click');
            alert('KendoReact Button was clicked.');
        };

        return <Button onClick={handleButtonClick}>My Button</Button>;
    };

    export default ButtonContainer;
    ```

## KendoReact Button Dependencies

The Buttons package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                 | Description                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*               | Contains the functionality necessary to define React components.                                            |
| react-dom                    | Contains the React renderer for the web.                                                                    |
| @progress/kendo-licensing    | Contains the internal infrastructure related to licensing.                                                  |
| @progress/kendo-svg-icons    | Contains the KendoReact SVG icons.                                                                          |
| @progress/kendo-react-common | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components. |
| @progress/kendo-react-popup  | Contains positioning logic for the Popup component.                                                         |
| @progress/kendo-react-intl   | Contains Internationalization Component                                                                     |

## Activating Your License Key

**Important**: The KendoReact Buttons have both free and premium features. Only the premium features require a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the premium features will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

The Button package provides the following components:

-   [ButtonGroup](slug://overview_buttongroup)
-   [Chip](slug://overview_chip)
-   [ChipList](slug://overview_chiplist)
-   [DropdownButton](slug://overview_dropdownbutton) (premium)
-   [SplitButton](slug://icons_splitbutton) (premium)
-   [FloatingActionButton](slug://overview_floatingactionbutton)
-   [FloatingToolbar](slug://overview_floatingtoolbar) (premium)
-   [Toolbar](slug://overview_toolbar)

## Learning Resources

-   [Virtual Classroom (Introductory Course Available to Trial and Commercial License Holders)](https://learn.telerik.com/learn/course/external/view/elearning/14/kendoreact)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
