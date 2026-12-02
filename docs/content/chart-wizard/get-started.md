---
title: Getting Started
description: 'Get started with the KendoReact Chart Wizard and learn more about how to use the component in standalone component in React projects.'
components: ['chartwizard']
slug: getstarted_chart-wizard
position: 20
---

# Getting Started with the KendoReact Chart Wizard

This guide provides the information you need to start using the KendoReact Chart Wizard&mdash;it includes instructions about the recommended installation approach, the code for running the project, and links to additional resources.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="chart-wizard/get-started/" height="750"></demo>

## Before You Begin

If you do not have a React project, create one with Vite by running the following command:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Chart Wizard journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Chart Wizard package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-chart-wizard) and can be installed using the npm package manager.

To install the Chart Wizard package along with its [dependencies](#kendoreact-chart-wizard-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-chart-wizard @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

> The KendoReact Chart Wizard is a premium component that requires a [commercial license key or an active trial license key](slug:my_license).

1. In `src/App.tsx`, import the `ChartWizard` component and the `ChartWizardDataRow` type from the Chart Wizard package:

    ```tsx
    import { ChartWizard, type ChartWizardDataRow } from '@progress/kendo-react-chart-wizard';
    ```

1. Define the data passed to the `ChartWizard` component:

    ```tsx
    const chartWizardData: ChartWizardDataRow[] = [
        [
            { field: 'Product Name', value: 'Calzone' },
            { field: 'Quantity', value: 1 },
            { field: 'Price', value: 12.39 },
            { field: 'Tax', value: 2.48 },
            { field: 'Total', value: 14.87 }
        ],
        [
            { field: 'Product Name', value: 'Margarita' },
            { field: 'Quantity', value: 2 },
            { field: 'Price', value: 8.79 },
            { field: 'Tax', value: 3.52 },
            { field: 'Total', value: 21.1 }
        ],
        [
            { field: 'Product Name', value: 'Pollo Formaggio' },
            { field: 'Quantity', value: 1 },
            { field: 'Price', value: 13.99 },
            { field: 'Tax', value: 2.8 },
            { field: 'Total', value: 16.79 }
        ]
    ];
    ```

1. Add the Chart Wizard markup to the return statement of the `App` component in `src/App.tsx`:

    ```tsx
    return <ChartWizard data={chartWizardData} />;
    ```

1. Run the application from the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Chart Wizard on the page.

## KendoReact Chart Wizard Dependencies

The Chart Wizard package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                    | Description                                                                                                                                                                 |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                  | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                       | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-react-buttons   | Contains the KendoReact Button components.                                                                                                                                  |
| @progress/kendo-react-charts    | Contains the KendoReact Chart components.                                                                                                                                   |
| @progress/kendo-react-common    | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components.                                                                 |
| @progress/kendo-react-dialogs   | Contains the KendoReact Dialog components.                                                                                                                                  |
| @progress/kendo-react-form      | Contains the KendoReact Form components.                                                                                                                                    |
| @progress/kendo-react-dropdowns | Contains the KendoReact Dropdowns, which allows users to choose from a predefined list of options.                                                                          |
| @progress/kendo-react-grid      | Contains the KendoReact Grid component.                                                                                                                                     |
| @progress/kendo-react-inputs    | Contains the KendoReact Inputs, which the input of data, based on a specific and predefined format.                                                                         |
| @progress/kendo-react-intl      | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-react-labels    | Contains the KendoReact Label components.                                                                                                                                   |
| @progress/kendo-react-layout    | Contains the KendoReact Layout components.                                                                                                                                  |
| @progress/kendo-react-popup     | Contains the KendoReact Popup components.                                                                                                                                   |
| @progress/kendo-licensing       | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-svg-icons       | Contains the KendoReact SVG icons.                                                                                                                                          |

## Activating Your License Key

**Important**: The KendoReact Chart Wizard is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Binding the Chart Wizard to data](slug:databinding_chart-wizard)
-   [Export Options](slug:export_chart-wizard)
-   [Globalization](slug:globalization_chart-wizard)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [KendoReact Chart Wizard Overview](slug:overview_chart-wizard)
-   [KendoReact Chart Wizard API Reference](slug:api_chart-wizard)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
