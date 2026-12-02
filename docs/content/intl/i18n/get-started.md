---
title: Getting Started
description: 'Get started with the KendoReact Internationalization package and learn how to use it in React projects.'
components: ['general']
slug: get_started_intl
position: 10
---

# Getting Started with the KendoReact Internationalization

This guide provides the information you need to start using the KendoReact Internationalization component—it includes instructions about the available installation approaches, the required dependencies, the code for running the project, and links to additional resources.

After the completion of this guide, you will be able to achieve an end result as demonstrated in the following example.

<demo metaUrl="intl/getting-started/func/" height="150"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Internationalization journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Internationalization package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-intl) and can be installed using the npm package manager.

To install the Internationalization package along with its [dependencies](#kendoreact-internationalization-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-intl @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

1. After successfully installing the Internationalization package, use the [`useInternationalization`]({% slug api_intl_useinternationalization %}) hook to access the `IntlService`:

```jsx
import { useInternationalization } from '@progress/kendo-react-intl';
```

2. In `src/App.tsx`, call the hook inside your component and use the `formatNumber` function of the service to format the number:

```tsx
const App = () => {
    const intl = useInternationalization();
    const decimal = 42.12365;

    return <h5>Result: {intl.formatNumber(decimal, 'n2')}</h5>;
};

export default App;
```

3. Run and serve the application by running the following command in the root folder.

```sh
  npm run dev
```

4.  Point your browser to [http://localhost:5173](http://localhost:5173/) to see the formatted number on the page.

## KendoReact Internationalization Dependencies

The Internationalization package requires the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) that have to be installed by your application:

| Package Name | Description |
| --- | --- |
| react | Contains the functionality necessary to define React components. |
| react-dom | Contains the React renderer for the web. |
| @progress/kendo-licensing | Contains the internal infrastructure related to licensing. |
| @progress/kendo-intl | Provides services for parsing and formatting dates and numbers. |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |

The following dependencies are required only when you apply internationalization to a locale that is different from the default `en-US` one.

-   cldr-core
-   cldr-dates-full
-   cldr-numbers-full

The following dependencies will be installed automatically:

-   prop-types

## Next Steps

-   [Loading Default and Additional Locale Data](slug:loadingdata_intl)
-   [Changing the Current Locale at Runtime](slug:reacting_to_locale_changes_intl)
-   [Services](slug:services_intl)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Internationalization Overview](slug:overview_intl)
-   [API Reference of the KendoReact Internationalization](slug:api_intl)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
