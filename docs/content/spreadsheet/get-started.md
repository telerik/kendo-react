---
title: Getting Started
description: 'Learn how to use the React Spreadsheet component by following a short tutorial - install the Spreadsheet package, import the component, add it to your app, and apply beautiful styles.'
components: ['spreadsheet']
slug: getstarted_spreadsheet
position: 10
---

# Getting Started with the KendoReact Spreadsheet

This guide provides essential information about using the KendoReact Spreadsheet package. You will learn how to install the Spreadsheet package, add a Spreadsheet component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="spreadsheet/get-started/func/" height="860"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Spreadsheet journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Spreadsheet package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-spreadsheet) and can be installed using the npm package manager.

To install the Spreadsheet package along with its [dependencies](#kendoreact-spreadsheet-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-spreadsheet @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the Spreadsheet component in the React App.

In the `src/App.tsx` file of your React project, import the `Spreadsheet` component from the Spreadsheet package.

```jsx-no-run
import { Spreadsheet } from '@progress/kendo-react-spreadsheet';
```

1. After installing the Spreadsheet package and importing the components, add the Spreadsheet tag to the App component file of your React project (for example, `src/App.tsx`).

2. Define the sheets data in `src/App.tsx` and load it through `defaultProps` to display an initial document in the component. The following data is a subset of the demo above.

    ```tsx
    const data = [
        {
            name: 'Food Order',
            rows: [
                { cells: [{ value: 'ID' }, { value: 'Product' }] },
                { cells: [{ value: 216321 }, { value: 'Calzone' }] },
                { cells: [{ value: 546897 }, { value: 'Margarita' }] }
            ]
        }
    ];
    ```

    Render the Spreadsheet in `src/App.tsx`:

    ```jsx-no-run
     function SpreadsheetContainer() {
       return (
          <Spreadsheet
             style={{
                width: '100%',
                height: 700
             }}
             defaultProps={{
                sheets: data
             }}
          />
       );
     }

     export default SpreadsheetContainer;
    ```

3. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

4. Navigate to <http://localhost:5173> to see the KendoReact Spreadsheet component on the page.

## KendoReact Spreadsheet Dependencies

The Spreadsheet package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                       | Description                                                                                                                                                                 |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                     | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                          | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-drawing            | Contains the Drawing library, which provides interactive vector graphics.                                                                                                   |
| @progress/kendo-licensing          | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-react-buttons      | Contains the KendoReact Buttons components.                                                                                                                                 |
| @progress/kendo-react-dropdowns    | Contains the KendoReact Dropdowns, which allows users to choose from a predefined list of options.                                                                          |
| @progress/kendo-react-inputs       | Contains the KendoReact Inputs components.                                                                                                                                  |
| @progress/kendo-react-intl         | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-react-layout       | Contains the KendoReact Layout components.                                                                                                                                  |
| @progress/kendo-react-popup        | Contains the KendoReact Popup component.                                                                                                                                    |
| @progress/kendo-react-sortable     | Contains the KendoReact Sortable component.                                                                                                                                 |
| @progress/kendo-react-upload       | Contains the KendoReact Upload components.                                                                                                                                  |
| @progress/kendo-svg-icons          | Contains the KendoReact SVG icons.                                                                                                                                          |
| @progress/jszip-esm | Provides ZIP archive functionality. |
| @progress/kendo-common | Contains shared Kendo utilities. |
| @progress/kendo-date-math | Contains date manipulation utilities. |
| @progress/kendo-file-saver | Provides file-saving functionality. |
| @progress/kendo-ooxml | Provides Excel workbook generation. |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |
| @progress/kendo-react-dialogs | Contains the KendoReact Dialogs components. |
| @progress/kendo-spreadsheet-common | Contains shared Spreadsheet functionality. |

## Activating Your License Key

**Important**: The KendoReact Spreadsheet is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Globalization]({% slug globalization_spreadsheet %})
-   [Toolbar]({% slug toolbar_spreadsheet %})
-   [Events]({% slug events_spreadsheet %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Spreadsheet Overview](slug:overview_spreadsheet)
-   [API Reference of the KendoReact Spreadsheet](slug:api_spreadsheet)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
