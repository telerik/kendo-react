---
title: Getting Started
description: 'Get started with the Tooltips package by KendoReact and learn how to use the Tooltips components in React projects.'
slug: getstarted_tooltips
position: 1
components: ['tooltip', 'popover']
---

# Getting Started with the KendoReact Tooltips

This guide provides essential information about using the KendoReact Tooltips package&mdash;you will learn how to install the package and add a free Tooltip to your project, and style the components. The steps demonstrated in this guide are applicable to all KendoReact Tooltips.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="tooltip/get-started/func/" height="100"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Tooltips journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Tooltips package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-tooltip) and can be installed using the npm package manager.

To install the Tooltips package along with its [dependencies](#kendoreact-tooltip-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-tooltip @progress/kendo-theme-meridian
```

This example also uses a Button. Install the Buttons package:

```sh
npm i @progress/kendo-react-buttons
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the Tooltips npm package, import the desired components in the React App. This guide shows how to add the Tooltip.

In the App component file of your React project (for example, `src/App.tsx`), add the following code:

```tsx
import { Tooltip } from '@progress/kendo-react-tooltip';
import { Button } from '@progress/kendo-react-buttons';
```

1. After installing the Tooltips package and importing the components, add a Button and the Tooltip tags to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    <Tooltip anchorElement="target" position="bottom">
        <Button title="Saves the current document">Save</Button>
    </Tooltip>
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Tooltip component on the page.

## KendoReact Tooltip Dependencies

The Tooltips package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                 | Description                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*               | Contains the functionality necessary to define React components.                                            |
| react-dom                    | Contains the React renderer for the web.                                                                    |
| @progress/kendo-react-popup  | Contains positioning logic for the Popover component                                                        |
| @progress/kendo-licensing    | Contains the internal infrastructure related to licensing.                                                  |
| @progress/kendo-svg-icons    | Contains the KendoReact SVG icons.                                                                          |
| @progress/kendo-react-common | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components. |

## Next Steps

Now try to add another component from the Tooltips package yourself. The procedures for [installing](#install-the-component), [importing](#use-the-component), and [using](#use-the-component) the tooltip components are identical for all components in the package.

The Tooltips package provides the following free React components:

- [Tooltip](slug:overview_tooltip)
- [Popover](slug:overview_popover)

## Learning Resources

- [Getting Started with KendoReact](slug:getting_started)
- [React Tooltips Overview](slug:overview_tooltips)
- [API Reference of the KendoReact Tooltips](slug:api_tooltip)
- [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
- [Video Courses](slug:virtualclass)
- [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
- [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
- [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
- [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
- [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
