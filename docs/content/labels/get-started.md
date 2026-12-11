---
title: Getting Started
description: 'Get started with the React Labels package by KendoReact and learn how to use the free React components.'
slug: get_started_labels
position: 1
components: ['error', 'floatinglabel', 'hint', 'label']
---

# Getting Started with the KendoReact Labels

This guide provides essential information about using the KendoReact Labels package&mdash;you will learn how to install the package and add free React Labels components to your project. The steps demonstrated in this guide are applicable to all KendoReact Labels.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="labels/get-started/func/" height="160"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Labels journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Labels package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-labels) and can be installed using the npm package manager.

To install the Labels package along with its [dependencies](#kendoreact-labels-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-labels @progress/kendo-theme-meridian
```

The Label is not intended to be used as a standalone component, therefore you also need to import an Input or another focusable element and link the Label to it. Install the KendoReact [Inputs](slug:overview_inputs) package used in this example:

```sh
npm i @progress/kendo-react-inputs
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

Place the `import` statements in the App component file (for example: `src/App.tsx`) for your project. Note that the steps for installing and importing all Labels components are identical for all components in the package.

```tsx
import { Label, Hint } from '@progress/kendo-react-labels';
import { Input } from '@progress/kendo-react-inputs';
```

1. After installing the Labels package and importing the components, add the Label, Hint and Inputs tags to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    const App = () => {
        const editorId = 'firstName';
        return (
            <div>
                <Label editorId={editorId}>First Name&nbsp;</Label>
                <Input id={editorId} />
                <Hint id={editorId}>e.g. Peter</Hint>
            </div>
        );
    };
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Labels components on the page.

## KendoReact Labels Dependencies

The Labels package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                 | Description                                                                                                                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*               | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                    | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-licensing    | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-react-intl   | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-react-common | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components.                                                                 |

## Next Steps

Now try to add another component from the Labels package yourself. The procedures for [installing](#install-the-component), [importing](#use-the-component), and [using](#use-the-component) the Labels components are identical for all components in the package.

The Labels package provides the following components:

-   [Label](slug://label_labels)
-   [FloatingLabel](slug://floating_label_labels)
-   [Hint](slug://hint_labels)
-   [Error](slug://error_labels)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Labels Overview](slug:overview_labels)
-   [API Reference of the KendoReact Labels](slug:api_labels)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Getting Started with KendoReact Inputs]({% slug getstarted_inputs %})
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
