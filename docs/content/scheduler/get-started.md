---
title: Getting Started
page_title: 'Get Started with React Scheduler | KendoReact Docs & Demos'
description: 'Get started with the KendoReact Scheduler component and learn how to use it by following the steps in this step-by-step tutorial.'
components: ['scheduler']
slug: getstarted_scheduler
position: 10
---

# Getting Started with the KendoReact Scheduler

This guide provides essential information about using the KendoReact Scheduler. You will learn how to install the package, add a Scheduler component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="scheduler/overview/basic/func/" height="780"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Scheduler journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Scheduler package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-scheduler) and can be installed using the npm package manager.

To install the Scheduler package along with its [dependencies](#kendoreact-scheduler-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-scheduler @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

Once you install the npm package, import the Scheduler and the components that are necessary to display the day, month, and week view.

```jsx
import { Scheduler, AgendaView, TimelineView, DayView, WeekView, MonthView } from '@progress/kendo-react-scheduler';
```

1. Create a `src/events-utc.ts` file that contains the data and a predefined display date. The following event is taken from the sample data in the demo above.

    ```ts
    const currentYear = new Date().getFullYear();

    export const displayDate = new Date(Date.UTC(currentYear, 5, 10));
    export const sampleData = [
        {
            id: 5,
            title: 'Take the dog to the vet',
            start: new Date(Date.UTC(currentYear, 5, 10, 7)),
            end: new Date(Date.UTC(currentYear, 5, 10, 8))
        }
    ];
    ```

    Import the data and display date in `src/App.tsx`:

    ```jsx
    import { sampleData, displayDate } from './events-utc';
    ```

2. Add the Scheduler component together with the `AgendaView`, `TimelineView`, `DayView`, `WeekView`, and `MonthView` in `src/App.tsx`. Pass the `sampleData` and `displayDate` that are obtained from the `events-utc.ts` file.

    ```jsx
    const App = () => (
        <Scheduler data={sampleData} defaultDate={displayDate}>
            <AgendaView />
            <TimelineView />
            <DayView />
            <WeekView />
            <MonthView />
        </Scheduler>
    );

    export default App;
    ```

3. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

4. Navigate to <http://localhost:5173> to see the KendoReact Scheduler component on the page.

## KendoReact Scheduler Dependencies

The Scheduler package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                     | Description                                                                                                                                                                |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                   | Contains the functionality necessary to define React components.                                                                                                           |
| react-dom                        | Contains the React renderer for the web.                                                                                                                                   |
| @progress/kendo-licensing        | Contains the internal infrastructure related to licensing.                                                                                                                 |
| @progress/kendo-react-intl       | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers |
| @progress/kendo-react-popup      | Contains the KendoReact Popup components.                                                                                                                                  |
| @progress/kendo-react-dialogs    | Contains the KendoReact Dialogs components.                                                                                                                                |
| @progress/kendo-react-dateinputs | Contains the KendoReact Date Input components.                                                                                                                             |
| @progress/kendo-react-dropdowns  | Contains the KendoReact Dropdown components.                                                                                                                               |
| @progress/kendo-react-inputs     | Contains the KendoReact Input components.                                                                                                                                  |
| @progress/kendo-react-buttons    | Contains the KendoReact Button components.                                                                                                                                 |
| @progress/kendo-date-math        | Contains the KendoReact typescript package exporting functions for Date manipulations.                                                                                     |
| @progress/kendo-svg-icons        | Contains the KendoReact SVG icons.                                                                                                                                         |
| @progress/kendo-data-query | Contains helpers for data operations. |
| @progress/kendo-drawing | Contains the Drawing library. |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |
| @progress/kendo-react-form | Contains the KendoReact Form components. |
| @progress/kendo-react-tooltip | Contains the KendoReact Tooltip components. |

## Activating Your License Key

**Important**: The KendoReact Scheduler is a premium component that requires a license key file to be installed in your project:

- **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
- **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

- [Editing]({% slug editing_scheduler %})
- [Grouping]({% slug grouping_scheduler %})
- [Timezones]({% slug timezones_scheduler %})
- [Keyboard Navigation]({% slug keyboard_navigation_scheduler %})

## Learning Resources

- [Getting Started with KendoReact](slug:getting_started)
- [React Scheduler Overview](slug:overview_scheduler)
- [API Reference of the KendoReact Scheduler](slug:api_scheduler)
- [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
- [Video Courses](slug:virtualclass)
- [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
- [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
- [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
- [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
- [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
- [KendoReact Scheduler](https://www.telerik.com/kendo-react-ui/components/scheduler/)
