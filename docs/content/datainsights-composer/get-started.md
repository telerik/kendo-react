---
title: Getting Started
description: 'Get started with the KendoReact DatAInsights Composer and learn how to install it, connect it to an AI service, and use it in React projects.'
components: ['datainsightscomposer']
slug: getstarted_datainsights-composer
position: 20
tier: premium
---

# Getting Started with the KendoReact DatAInsights Composer

This guide provides essential information about using the KendoReact DatAInsights Composer package&mdash;you will learn how to install the package, add a DatAInsights Composer to your project, connect it to an AI service, style the component, and activate your license.

<CtaPanelOverview></CtaPanelOverview>

After completing this guide, you will be able to reproduce the following example.

> The demo sends the prompts to a Telerik demo AI endpoint. In your application, use an endpoint of your own backend, as described in the [Use the Component](#use-the-component) section.

<demo metaUrl="datainsights-composer/get-started/" height="1000"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

The DatAInsights Composer generates the visualizations through an AI service. To complete this guide, you need an endpoint in your own backend that receives the prompts, forwards them to an AI provider, and returns the reply of the model. Never expose the credentials of the AI provider to the browser.

> tip You can accelerate your DatAInsights Composer journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact DatAInsights Composer package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-datainsights-composer) and can be installed using the npm package manager.

To install the DatAInsights Composer package along with its [dependencies](#kendoreact-datainsights-composer-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-datainsights-composer @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With the `import "@progress/kendo-theme-meridian/dist/all.css";` statement present in your code, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the `DatAInsightsComposer` component and the `createDefaultAIClient` helper in your App component file (for example, `src/App.tsx`).

```tsx
import {
    DatAInsightsComposer,
    createDefaultAIClient,
    type DatAInsightsComposerAITransport,
    type DatasetDescriptor
} from '@progress/kendo-react-datainsights-composer';
```

1. Describe the datasets that the user can query. The AI receives dataset metadata, including the field descriptions, but not the data rows. The optional `data` holds the rows that are used to render the result locally.

    ```tsx
    const datasets: DatasetDescriptor[] = [
        {
            id: 'sales-orders',
            label: 'Sales orders',
            description: 'Customer orders with the region, product category, quantity, and revenue of each order.',
            fields: [
                { name: 'Region', type: 'string' },
                { name: 'Category', type: 'string' },
                { name: 'Revenue', type: 'number', description: 'Revenue in USD' }
            ],
            data: [
                { Region: 'Europe', Category: 'Beverages', Revenue: 1045 },
                { Region: 'Asia', Category: 'Seafood', Revenue: 558 }
            ]
        }
    ];
    ```

1. Implement a [`DatAInsightsComposerAITransport`](slug:api_datainsights-composer_datainsightscomposeraitransport) that sends the prompts to your AI endpoint. The transport receives the `systemPrompt`, the `userPrompt`, and the `responseSchema` that the component builds, and returns the model reply in the `content` property.

    ```tsx
    const transport: DatAInsightsComposerAITransport = {
        async sendPromptAsync({ systemPrompt, userPrompt, responseSchema, signal }) {
            const response = await fetch('/api/data-insights', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ systemPrompt, userPrompt, responseSchema }),
                signal
            });

            if (!response.ok) {
                throw new Error(`AI request failed with status ${response.status}`);
            }

            const { text } = await response.json();

            return { content: text };
        }
    };
    ```

    The `/api/data-insights` endpoint in this example is an endpoint of your own backend. It forwards the prompts to the AI provider, requests the JSON output that matches the `responseSchema`, and returns the model reply as a JSON string in the `text` field. Keep the credentials of the AI provider on the server.

1. Create an AI client. The [`createDefaultAIClient`](slug:api_datainsights-composer_createdefaultaiclient) helper creates the [default AI client](slug:controlled_datainsights-composer#controlled-with-the-default-ai-client), which builds the prompts, sends them through the transport, and sanitizes the response.

    ```tsx
    const aiClient = createDefaultAIClient(transport);
    ```

1. Add the `DatAInsightsComposer` to the App component file of your React project and set its [`datasets`](slug:api_datainsights-composer_datainsightscomposerprops#toc-datasets) and [`aiClient`](slug:api_datainsights-composer_datainsightscomposerprops#toc-aiclient) properties.

    ```tsx
    return <DatAInsightsComposer datasets={datasets} aiClient={aiClient} />;
    ```

1. Run the application and navigate to <http://localhost:5173> to see the KendoReact DatAInsights Composer component on the page. Enter a prompt, for example, `Show the revenue by category as a column chart`, and click **Generate**.

    ```sh
    npm run dev
    ```

## KendoReact DatAInsights Composer Dependencies

The DatAInsights Composer package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                            | Description                                                                                                 |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| react 18.x or 19.x                      | Contains the functionality necessary to define React components.                                            |
| react-dom                               | Contains the React renderer for the web.                                                                    |
| @progress/kendo-data-query              | Contains the data query functions that the component uses to process the data.                              |
| @progress/kendo-react-buttons           | Contains the KendoReact Button components.                                                                  |
| @progress/kendo-react-charts            | Contains the KendoReact Chart components.                                                                   |
| @progress/kendo-react-common            | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components. |
| @progress/kendo-react-conversational-ui | Contains the KendoReact Conversational UI components, including the PromptBox.                              |
| @progress/kendo-react-gauges            | Contains the KendoReact Gauge components.                                                                   |
| @progress/kendo-react-grid              | Contains the KendoReact Grid component.                                                                     |
| @progress/kendo-react-indicators        | Contains the KendoReact Indicators components.                                                              |
| @progress/kendo-react-intl              | Contains the KendoReact Internationalization package for the parsing and formatting of dates and numbers.   |
| @progress/kendo-react-popup             | Contains the KendoReact Popup components.                                                                   |
| @progress/kendo-react-treeview          | Contains the KendoReact TreeView components.                                                                |
| @progress/kendo-licensing               | Contains the internal infrastructure related to licensing.                                                  |
| @progress/kendo-svg-icons               | Contains the KendoReact SVG icons.                                                                          |

## Activating Your License Key

**Important**: The KendoReact DatAInsights Composer is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [DatAInsights Composer Data Binding](slug:databinding_datainsights-composer)
-   [DatAInsights Composer Components](slug:components_datainsights-composer)
-   [DatAInsights Composer User Interface](slug:userinterface_datainsights-composer)
-   [DatAInsights Composer Editing and History](slug:editing_datainsights-composer)
-   [DatAInsights Composer Controlled Mode](slug:controlled_datainsights-composer)
-   [DatAInsights Composer Events](slug:events_datainsights-composer)
-   [DatAInsights Composer States and Messages](slug:states_and_messages_datainsights-composer)
-   [DatAInsights Composer Globalization](slug:globalization_datainsights-composer)
-   [DatAInsights Composer Security](slug:security_datainsights-composer)
-   [DatAInsights Composer Accessibility](slug:accessibility_datainsights-composer)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [DatAInsights Composer Overview](slug:overview_datainsights-composer)
-   [API Reference of the KendoReact DatAInsights Composer](slug:api_datainsights-composer)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Styling Overview](slug:themesandstyles)
-   [Theme Builder](slug:themebuilder)
