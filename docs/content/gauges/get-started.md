---
title: Getting Started
description: 'Get started with the React Gauges package by KendoReact and learn how to use the components in a React project.'
slug: get_started_gauges
position: 1
components: ['arcgauge', 'circulargauge', 'lineargauge', 'radialgauge']
---

# Getting Started with the KendoReact Gauges

This guide provides essential information about using the KendoReact Gauges package&mdash;you will learn how to install the package, add Gauges to your project, style the components, and activate your license. The steps demonstrated in this guide are applicable to all KendoReact Gauges.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="gauges/get-started/func/" height="450"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Gauges journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Gauges package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-gauges) and can be installed using the npm package manager.

To install the Gauges package along with its [dependencies](#kendoreact-gauges-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-gauges @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

To style the ArcGauge, use the [Meridian theme](https://www.telerik.com/design-system/docs/themes/kendo-themes/meridian/), which is one of the [themes](slug:themesandstyles) for KendoReact.

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the Gauges package, import the desired components in the React App. This guide shows how to add the [`ArcGauge`](slug:overview_arcgauge_gauges).

In the App component file of your React project (for example, `src/App.tsx`), add the following code:

```tsx
import { ArcGauge } from '@progress/kendo-react-gauges';
```

1. After installing the Gauges package and importing the components, add the ArcGauge's tags to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    const App = () => {
        return <ArcGauge value={30} />;
    };
    export default App;
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact ArcGauge component on the page.

## KendoReact Gauges Dependencies

The Gauges package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name               | Description                                                                                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*             | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                  | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-react-intl | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-drawing    | Contains the Drawing library, which provides interactive vector graphics.                                                                                                   |
| @progress/kendo-licensing  | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components.                                                                                                              |

## Activating Your License Key

**Important**: The KendoReact Gauges are premium components that require a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the components will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

Now try to add another component from the Gauges package yourself. The procedures for [installing](#install-the-component), [importing](#use-the-component), and [using](#use-the-component) the Gauges components are identical for all components in the package.

If your project requires more Gauges, you can import them too. The Gauges package provides the following components:

-   [ArcGauge Overview](slug:overview_arcgauge_gauges) (premium)
-   [CircularGauge Overview](slug:overview_circulargauge_gauges) (premium)
-   [LinearGauge Overview](slug:overview_lineargauge_gauges) (premium)
-   [RadialGauge Overview](slug:overview_radialgauge_gauges) (premium)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Gauges Overview](slug:overview_gauges)
-   [API Reference of the KendoReact Gauges](slug:api_gauges)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
