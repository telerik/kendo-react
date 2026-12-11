---
title: Getting Started
description: 'Get started with the React ProgressBars package by KendoReact and learn how to use the free React components.'
slug: get_started_progressbars
position: 1
components: ['chunkprogressbar', 'progressbar']
---

# Getting Started with the KendoReact ProgressBars

This guide provides essential information about using the KendoReact ProgressBars package&mdash;you will learn how to install the package and add a free React ProgressBars component to your project. The steps demonstrated in this guide are applicable to all KendoReact ProgressBars (free and premium).

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="progressbars/get-started/func/" height="130"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your ProgressBars journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact ProgressBars package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-progressbars) and can be installed using the npm package manager.

To install the ProgressBars package along with its [dependencies](#kendoreact-progressbars-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-progressbars @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

Place the `import` statements in the App component file (for example: `src/App.tsx`) for your project. Note that the steps for installing and importing all ProgressBars components are identical.

```tsx
import { ProgressBar } from '@progress/kendo-react-progressbars';
```

> Using the free KendoReact [ProgressBar](slug://overview_progressbar) component does not require a license, even in production. To work with the premium [ChunkProgressBar](slug://overview_chunkprogressbar) component, you need a [commercial license key or an active trial license key](slug://my_license).

1. After installing the ProgressBars package and importing the components, add the `<ProgressBar>` tag to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    <ProgressBar value={50} />
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact ProgressBar component on the page.

## KendoReact ProgressBars Dependencies

The ProgressBars package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                    | Description                                                                                                 |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                  | Contains the functionality necessary to define React components.                                            |
| react-dom                       | Contains the React renderer for the web.                                                                    |
| @progress/kendo-licensing       | Contains the internal infrastructure related to licensing.                                                  |
| @progress/kendo-react-animation | Enables the animations in the KendoReact components.                                                        |
| @progress/kendo-react-common    | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components. |

## Activating Your License Key

**Important**: The KendoReact ProgressBars have both free and premium features. Only the premium features require a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the premium features will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page]({% slug my_license %}) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

Now try to add another component from the ProgressBars package yourself. The procedures for [installing](#install-the-component), [importing](#use-the-component), and [using](#use-the-component) the ProgressBars components are identical for all components in the package.

The ProgressBars package provides the following components:

-   [ProgressBar](slug:overview_progressbar)
-   [ChunkProgressBar](slug:overview_chunkprogressbar) (premium)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React ProgressBars Overview](slug:overview_progressbars)
-   [API Reference of the KendoReact ProgressBars](slug:api_progressbars)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
