---
title: Getting Started
description: 'Get started with the React Indicators package by KendoReact and learn how to use the free React components.'
slug: get_started_indicators
position: 1
components: ['badge', 'loader', 'skeleton']
---

# Getting Started with the KendoReact Indicators

This guide provides essential information about using the KendoReact Indicators package&mdash;you will learn how to install the package and add a free Indicator component to your project. The steps demonstrated in this guide are applicable to all KendoReact Indicators.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will have a free React [Loader](slug://overview_loader) up and running.

<demo metaUrl="indicators/get-started/func/" height="150"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Indicators journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Indicators package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-indicators) and can be installed using the npm package manager.

To install the Indicators package along with its [dependencies](#kendoreact-indicators-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-indicators @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

Place the `import` statements in the App component file (for example: `src/App.tsx`) for your project. Note that the steps for installing and importing all Indicators components are identical.

```tsx
import { Loader } from '@progress/kendo-react-indicators';
```

1. After installing the Indicators package and importing the components, add the Loader tag to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    <Loader />
    ```

1. Additionally, the Indicators provide built-in appearance properties which let you control the size of the component. Try to play around with the [appearance](slug://appearance_loader) of your Loader.

    ```tsx
    <Loader size="large" />
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Loader component on the page.

## KendoReact Indicators Dependencies

The Indicators package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                 | Description                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*               | Contains the functionality necessary to define React components.                                            |
| react-dom                    | Contains the React renderer for the web.                                                                    |
| @progress/kendo-licensing    | Contains the internal infrastructure related to licensing.                                                  |
| @progress/kendo-react-common | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components. |
| @progress/kendo-intl | Contains internationalization utilities for formatting dates and numbers. |
| @progress/kendo-react-intl | Contains the KendoReact Internationalization package. |

## Next Steps

Now try to add another component from the Indicators package yourself. The procedures for [installing](#install-the-component), [importing](#use-the-component), and [using](#use-the-component) the Indicators components are identical for all components in the package.

The Indicators package provides the following components:

-   [Badge](slug://overview_badge)
-   [Loader](slug://overview_loader)
-   [Skeleton](slug://overview_skeleton)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Indicators Overview](slug:overview_indicators)
-   [API Reference of the KendoReact Indicators](slug:api_indicators)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
