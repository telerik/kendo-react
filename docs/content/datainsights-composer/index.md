---
title: Overview
description: 'Try now the KendoReact DatAInsights Composer which turns natural-language prompts into interactive Grid, Chart, and Gauge visualizations.'
components: ['datainsightscomposer']
slug: overview_datainsights-composer
position: 10
tier: premium
---

# React DatAInsights Composer Overview

The KendoReact DatAInsights Composer turns a natural-language prompt and the metadata of your datasets into an interactive [Grid](slug:overview_grid), [Chart](slug:overview_chart_charts), or [Gauge](slug:overview_gauges) visualization. The component sends the prompt and the dataset metadata to the AI, never the data rows, and renders the result locally.

<CtaPanelOverview></CtaPanelOverview>

## React DatAInsights Composer Example

<demo metaUrl="datainsights-composer/overview/" height="1194"></demo>

## React DatAInsights Composer Key Features

You can customize the [communication with the AI service](slug:controlled_datainsights-composer), [selection of the dataset](slug:databinding_datainsights-composer), and [selection and configuration of the visualization](slug:components_datainsights-composer).

### User Interface

The user describes the desired Grid, Chart, or Gauge in plain language. You can configure the texts and the length of the prompt, the display of the datasets, and the disabled state of the component. [Read more about the user interface of the DatAInsights Composer](slug:userinterface_datainsights-composer).

### Editing and History

The user can refine the result with follow-up prompts, confirm or discard the changes, and return to an earlier version through the History. You can persist the saved visualizations and restore them later. [Read more about editing and History in the DatAInsights Composer](slug:editing_datainsights-composer).

### Data Binding

The DatAInsights Composer works with one or more datasets. The AI picks the dataset that matches the prompt, based on the metadata of the datasets, and the app can load the data on demand. [Read more about data binding in the DatAInsights Composer](slug:databinding_datainsights-composer).

### Visualization Components

The component generates a Grid, a Chart, or a Gauge, and filters, sorts, limits, and aggregates the data as the prompt requires. You can fix specific settings of the generated visualizations, or process the data in your app. [Read more about the visualization components of the DatAInsights Composer](slug:components_datainsights-composer).

### States and Messages

The component exposes [states and messages](slug:states_and_messages_datainsights-composer) for generation, refinement, clarification, and failures. It validates configurations before rendering them.

### Controlled Mode

You can control the prompt, the visualizations, and the History of the component from your code. Connect your backend through the default AI client and a transport, implement a custom client, or run the requests yourself in [controlled mode](slug:controlled_datainsights-composer).

### Events

The component raises events for the prompt, the generation, the data processing, the History, and the confirmation and removal actions. [Read more about the events of the DatAInsights Composer](slug:events_datainsights-composer).

### Globalization

You can translate the messages of the component and apply culture-specific formats to the dates and numbers. [Read more about the globalization of the DatAInsights Composer](slug:globalization_datainsights-composer).

### Security

Secure AI endpoints and credentials, restrict access to datasets, and validate untrusted input according to the [component and application security responsibilities](slug:security_datainsights-composer).

### Accessibility

Users can operate the component with the keyboard and with assistive technologies. [Read more about the accessibility of the DatAInsights Composer](slug:accessibility_datainsights-composer).

## Licensing

The KendoReact DatAInsights Composer is a premium component and requires a commercial license key or an active trial license key. The DatAInsights Composer is part of the KendoReact library, which offers a 30-day trial with a full-featured version of the library&mdash;no restrictions! Sign up for a [free trial](https://www.telerik.com/try/kendo-react-ui) of KendoReact.

## Support Options

For any questions about the use of the KendoReact DatAInsights Composer, or any other [KendoReact components](https://www.telerik.com/kendo-react-ui/components/), there are [several support options available](https://www.telerik.com/kendo-react-ui/support):

-   KendoReact license holders and anyone in an active trial can take advantage of the outstanding KendoReact customer support delivered by the developers who built the library. To submit a support ticket, use the [Telerik support system](https://www.telerik.com/account/support-tickets).
-   The [KendoReact forums](https://www.telerik.com/forums/kendo-ui-react) are part of the free support you can get from the community and from the KendoReact team on all kinds of general issues.
-   [KendoReact Feedback Portal](https://feedback.telerik.com/kendo-react-ui) and [KendoReact Roadmap](https://www.telerik.com/kendo-react-ui/roadmap/) provide information on the features in discussion and also those planned for release.
-   KendoReact uses [GitHub Issues](https://github.com/telerik/kendo-react/issues) as its bug tracker, and you can submit any related reports there. Also, check out the [closed list](https://github.com/telerik/kendo-react/issues?q=is%3Aissue+is%3Aclosed).
-   Need something unique that is tailor-made for your project? Progress offers its [Progress Services](https://www.progress.com/services) group that can work with you to create any customized solution that you might need.

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [Getting Started with the KendoReact DatAInsights Composer](slug:getstarted_datainsights-composer)
-   [API Reference of the KendoReact DatAInsights Composer](slug:api_datainsights-composer)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
