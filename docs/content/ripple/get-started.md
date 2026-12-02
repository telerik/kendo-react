---
title: Getting Started
description: 'Get started with the KendoReact Ripple package and learn how to use the Ripple component in React projects.'
components: ['ripple']
slug: get_started_ripple
position: 1
---

# Getting Started with the KendoReact Ripple

This guide provides essential information about using the KendoReact Ripple package&mdash;you will learn how to install the Ripple package, add a Ripple component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="ripple/get-started/func/" height="150"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Ripple journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Ripple package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-ripple) and can be installed using the npm package manager.

To install the Ripple package along with its [dependencies](#kendoreact-ripple-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-ripple @progress/kendo-theme-meridian
```

This example also uses a Button. Install the Buttons package:

```sh
npm i @progress/kendo-react-buttons
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the Ripple component in the React App.

In the `src/App.tsx` file of your React project, import the `Ripple` component from the Ripple package.

```jsx-no-run
import { Ripple } from '@progress/kendo-react-ripple';
import { Button } from '@progress/kendo-react-buttons';
```

1. Add a button element on the page. You will add a ripple effect over it.

    ```jsx
    <Button className="mt-3 mb-1">Click Me</Button>
    ```

1. Wrap the button element with the `Ripple` component. That will add the effect on click.

    ```jsx
    <Ripple>
        <Button className="mt-3 mb-1">Click Me</Button>
    </Ripple>
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Ripple component on the page.

## KendoReact Ripple Dependencies

The Ripple package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name | Description |
| --- | --- |
| react | Contains the functionality necessary to define React components. |
| react-dom | Contains the React renderer for the web. |
| @progress/kendo-licensing | Contains the internal infrastructure related to licensing. |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |
| @progress/kendo-ripple | Contains shared ripple effect functionality. |

## Activating Your License Key

**Important**: The KendoReact Ripple is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page]({% slug my_license %}) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [API Reference of the Ripple]({% slug api_ripple_rippleprops %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Ripple Overview](slug:overview_ripple)
-   [API Reference of the KendoReact Ripple](slug:api_ripple)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
