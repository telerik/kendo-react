---
title: Getting Started
description: 'Get started with the React Charts package by KendoReact and learn more about how to use the Charts components in React projects.'
slug: getstarted_charts
position: 1
components: ['chart']
---

# Getting Started with the KendoReact Charts

This guide provides information about using the KendoReact Charts&mdash;you will learn how to install the package, add a Chart component to your project, style the component, and activate your license. The steps in this guide are applicable to all components in the Charts package.

<CtaPanelOverview></CtaPanelOverview>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="charts/get-started/func/" height="465"></demo>

## Before You Begin

If you do not have a React project, create one with Vite by running the following command:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> You can accelerate your Charts journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Charts package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-charts) and can be installed using the npm package manager.

To install the Charts package along with its [dependencies](#kendoreact-charts-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-charts @progress/kendo-theme-meridian
```

To style the Chart, install and import the [Meridian theme](https://www.telerik.com/design-system/docs/themes/kendo-themes/meridian/), which is one of the [themes]({% slug themesandstyles %}) for KendoReact.

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

> The KendoReact Charts are premium components that require a [commercial license key or an active trial license key](slug:my_license).

After installing the Charts package, import the desired components in the React App. In this guide, you will add [data series]({% slug series_chart_charts %}) to the [Chart]({% slug overview_chart_charts %}), and this requires you to import the [`ChartSeries`]({% slug api_charts_chartseries %}) collection and the [`ChartSeriesItem`]({% slug api_charts_chartseriesitem %}) configuration component.

In the App component file of your React project (for example, `src/App.tsx`), add the following code:

```tsx
import { Chart, ChartSeries, ChartSeriesItem } from '@progress/kendo-react-charts';
```

If your project requires additional components from the Charts package, you can import them too. The Charts package exports the following components:

- Chart
- Sparkline
- StockChart

1. After installing the Charts package and importing the components, add the Chart tags to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    // Provide some sample data for the Chart
    const data = [1, 2, 3, 5, 8, 13];

    const App = () => (
        <Chart>
            <ChartSeries>
                <ChartSeriesItem data={data} name="Fibonacci" />
            </ChartSeries>
        </Chart>
    );

    export default App;
    ```

1. Run the application from the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Chart component on the page.

Now try to add another component from the Charts package yourself. The procedures for [installing](#install-the-component), [importing](#use-the-component), and [using](#use-the-component) the Charts are identical for all components in the package.

## KendoReact Charts Dependencies

The Charts package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                | Description                                                                                                                                                                 |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*              | Contains the functionality necessary to define React components.                                                                                                             |
| react-dom                   | Contains the React renderer for the web.                                                                                                                                     |
| @progress/kendo-licensing    | Contains the internal infrastructure related to licensing.                                                                                                                   |
| @progress/kendo-react-common | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components.                                                                  |
| @progress/kendo-react-intl   | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-react-layout | Contains the KendoReact Layout components.                                                                                                                                   |
| @progress/kendo-react-popup  | Contains the KendoReact Popup component.                                                                                                                                     |
| @progress/kendo-drawing      | Contains the Drawing library, which provides interactive vector graphics.                                                                                                    |
| @progress/kendo-svg-icons    | Contains the KendoReact SVG icons.                                                                                                                                           |

The following dependencies are automatically installed:

| Package Name          | Description                                                               |
| --------------------- | ------------------------------------------------------------------------- |
| @progress/kendo-charts | Contains the charting engine used by the KendoReact Charts.                |
| prop-types            | One of the common scripts used by the KendoReact components.               |

## Activating Your License Key

**Important**: The KendoReact Charts are premium components that require a license key file to be installed in your project:

- **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
- **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the components will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

- [Data Series](slug:series_chart_charts)
- [Axes](slug:axes_chart_charts)
- [Appearance](slug:appearance_chart_charts)
- [Glossary]({% slug glossary_charts %})

## Learning Resources

KendoReact is an enterprise-grade UI library with 120+ free and premium components. You can use the [50+ free components and features of KendoReact]({% slug getting_started_free_vs_premium %}), even in production, no license required.

- [Getting Started with KendoReact](slug:getting_started)
- [KendoReact Charts Overview](slug:overview_charts)
- [API Reference of the KendoReact Charts](slug:api_charts)
- [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
- [Video Courses](slug:virtualclass)
- [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
- [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)

### Implementing React Charts: Video Tutorial

With this 10-minute video tutorial, you’ll learn how to implement a good-looking chart that is customized with animations, custom axes, tooltips, a title and chart legend with just a few lines of code. You’ll also see how to connect your React charts to a data set.

- [React Charts Tutorial with the KendoReact Chart Library](https://www.telerik.com/videos/react-charts-tutorial-with-the-kendoreact-chart-library)
