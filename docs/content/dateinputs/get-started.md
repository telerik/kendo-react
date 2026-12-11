---
title: Getting Started
description: 'Get started with the React Date Inputs package by KendoReact and learn how to use the free React components.'
slug: get_started_dateinputs
position: 1
components: ['calendar', 'dateinput', 'datepicker', 'daterangepicker', 'datetimepicker', 'multiviewcalendar', 'timepicker']
---

# Getting Started with the KendoReact Date Inputs

This guide provides essential information about using the KendoReact Date Inputs package&mdash;you will learn how to install the package, add a free React Date Inputs component to your project. The steps demonstrated in this guide are applicable to all KendoReact Date Inputs (free and premium).

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will have a free React [Date Picker](slug://overview_datepicker) up and running.

<demo metaUrl="dateinputs/get-started/func/" height="450"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Date Inputs journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Date Inputs package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-dateinputs) and can be installed using the npm package manager.

To install the Date Inputs package along with its [dependencies](#kendoreact-date-inputs-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-dateinputs @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

Place the `import` statements in the App component file (for example: `src/App.tsx`) for your project. Note that the steps for installing and importing all Date Inputs components are identical.

```tsx
import { DatePicker } from '@progress/kendo-react-dateinputs';
```

> Using the free KendoReact Date Inputs components does not require a license, even in production. To work with any of the premium components in the package, you need a [commercial license key or an active trial license key](slug://my_license).

1. After installing the Date Inputs package and importing the components, add the DatePicker tags to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    <DatePicker />
    ```

1. Additionally, the Date Inputs provide built-in appearance properties which let you control the size, roundness, and fill mode of the component. Try to play around with the [appearance](slug://appearance_datepicker) of your Date Picker.

    ```tsx
    <DatePicker size="large" fillMode="outline" />
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact DatePicker component on the page.

## KendoReact Date Inputs Dependencies

The Date Inputs package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                       | Description                                                                                                                                                                 |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                     | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                          | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-licensing          | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-svg-icons          | Contains the KendoReact SVG icons.                                                                                                                                          |
| @progress/kendo-date-math          | Contains the logic for working with date objects and timezones.                                                                                                             |
| @progress/kendo-dateinputs-common  | Contains shared Date Inputs logic and utilities for the KendoReact, Kendo UI for Vue, and Kendo UI for Angular libraries.                                                   |
| @progress/kendo-intl               | Contains the internationalization utilities for formatting dates and numbers.                                                                                              |
| @progress/kendo-react-buttons      | Contains the KendoReact Buttons components.                                                                                                                                 |
| @progress/kendo-react-common       | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components.                                                                 |
| @progress/kendo-react-intl         | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-react-labels       | Contains the KendoReact Labels components.                                                                                                                                  |
| @progress/kendo-react-layout       | Contains the KendoReact Layout components.                                                                                                                                  |
| @progress/kendo-react-popup        | Contains positioning logic for the Popup component.                                                                                                                         |

## Activating Your License Key

**Important**: The KendoReact Date Inputs have both free and premium features. Only the premium features require a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the premium features will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

Now try to add another component from the Date Inputs package yourself. The procedures for [installing](#install-the-component), [importing](#use-the-component), and [using](#use-the-component) the Date Inputs components are identical for all components in the package.

The Date Inputs package provides the following components:

-   [Calendar](slug://overview_calendar)
-   [DateInput](slug://overview_dateinput)
-   [DatePicker](slug://overview_datepicker)
-   [DateTimePicker](slug://overview_datetimepicker)
-   [DateRangePicker](slug://overview_daterangepicker) (premium)
-   [MultiViewCalendar](slug://overview_multiviewcalendar) (premium)
-   [TimePicker](slug://overview_timepicker) (premium)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Date Inputs](slug:overview_dateinputs)
-   [API Reference of the KendoReact Date Inputs](slug:api_dateinputs)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
