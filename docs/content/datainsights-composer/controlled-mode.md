---
title: Controlled Mode
description: 'Manage the state and AI requests of the KendoReact DatAInsights Composer with your own endpoints, prompts, and request logic.'
components: ['datainsightscomposer']
slug: controlled_datainsights-composer
position: 50
tier: premium
---

# DatAInsights Composer Controlled Mode

In controlled mode, your app owns the prompt, configurations, and History. Pass their values as props and update them through the component events.

The sections that follow also show how to connect your own AI endpoint, prompts, and request logic. Keep provider credentials on your backend and follow the [security guidelines](slug:security_datainsights-composer).

## Controlled and Uncontrolled Properties

Each part of the state has a controlled property, an initial value for the uncontrolled mode, and the events that report the changes. When you set a controlled property, the component renders only what you pass and reports the intended changes through the events.

| Controlled property                                                                                 | Uncontrolled initial value                                                                                        | Update it from                                                                                                                                                                                                                                                                                                                                                         |
| :-------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`prompt`](slug:api_datainsights-composer_datainsightscomposerprops#toc-prompt)                     | [`defaultPrompt`](slug:api_datainsights-composer_datainsightscomposerprops#toc-defaultprompt)                     | [`onPromptChange`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptchange)                                                                                                                                                                                                                                                                        |
| [`configs`](slug:api_datainsights-composer_datainsightscomposerprops#toc-configs)                   | [`defaultConfigs`](slug:api_datainsights-composer_datainsightscomposerprops#toc-defaultconfigs)                   | [`onConfigChange`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onconfigchange), [`onConfirm`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onconfirm), [`onDiscard`](slug:api_datainsights-composer_datainsightscomposerprops#toc-ondiscard), and [`onRemove`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onremove) |
| [`editing`](slug:api_datainsights-composer_datainsightscomposerprops#toc-editing)                   | [`defaultEditing`](slug:api_datainsights-composer_datainsightscomposerprops#toc-defaultediting)                   | [`onEditingChange`](slug:api_datainsights-composer_datainsightscomposerprops#toc-oneditingchange)                                                                                                                                                                                                                                                                      |
| [`history`](slug:api_datainsights-composer_datainsightscomposerprops#toc-history)                   | [`initialHistory`](slug:api_datainsights-composer_datainsightscomposerprops#toc-initialhistory)                   | [`onHistoryItemCreate`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onhistoryitemcreate), [`onHistoryItemRestore`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onhistoryitemrestore), and [`onDiscard`](slug:api_datainsights-composer_datainsightscomposerprops#toc-ondiscard)                                                      |
| [`currentHistoryId`](slug:api_datainsights-composer_datainsightscomposerprops#toc-currenthistoryid) | [`initialCurrentHistoryId`](slug:api_datainsights-composer_datainsightscomposerprops#toc-initialcurrenthistoryid) | [`onHistoryItemCreate`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onhistoryitemcreate), [`onHistoryItemRestore`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onhistoryitemrestore), and [`onDiscard`](slug:api_datainsights-composer_datainsightscomposerprops#toc-ondiscard)                                                      |
| [`message`](slug:api_datainsights-composer_datainsightscomposerprops#toc-message)                   | &mdash;                                                                                                           | Your code, for example, from [`onPromptSubmit`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptsubmit)                                                                                                                                                                                                                                           |
| [`loading`](slug:api_datainsights-composer_datainsightscomposerprops#toc-loading)                   | &mdash;                                                                                                           | Your code, for example, from [`onPromptSubmit`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptsubmit)                                                                                                                                                                                                                                           |

-   `history` and `currentHistoryId` go together. Update both in the same handler, so the selected item always exists in the list. Discard can remove History items, so update both values in `onDiscard` as well.
-   When `editing` is controlled, the component reports the user's request to open or close the edit mode through `onEditingChange`, and your code applies it.

## Controlled Prompt and Configurations

To control the prompt, set [`prompt`](slug:api_datainsights-composer_datainsightscomposerprops#toc-prompt) and update it in [`onPromptChange`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptchange). To control the visualizations, set [`configs`](slug:api_datainsights-composer_datainsightscomposerprops#toc-configs) and update it from the `values` of [`onConfigChange`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onconfigchange). Changing either value from your code updates the component.

The following snippet shows the pattern for both properties.

```tsx-no-run
const [prompt, setPrompt] = React.useState('');
const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([]);

<DatAInsightsComposer
    datasets={datasets}
    aiClient={aiClient}
    prompt={prompt}
    onPromptChange={(event) => setPrompt(event.value)}
    configs={configs}
    onConfigChange={(event) => setConfigs(event.values)}
/>;
```

The following example controls the prompt and the configurations. **Update state** sets a new prompt and changes the page size of the Grid, and **Reset state** clears both values.

<demo metaUrl="datainsights-composer/controlled-mode/" height="1100"></demo>

## Controlled with a Custom AI Client

Implement [`DatAInsightsComposerAIClient`](slug:api_datainsights-composer_datainsightscomposeraiclient) to build your own prompts and requests. To reuse the built-in instructions, build the system prompt with [`buildGenerationPrompt`](slug:api_datainsights-composer_buildgenerationprompt) by passing the fields of the dataset, the current configurations when the user refines, and the `options` that the component passes to your client method. You can append your own instructions to the result. Sanitize model replies with [`toDatAInsightsComposerAIResponse`](slug:api_datainsights-composer_todatainsightscomposerairesponse) and forward [`options.signal`](slug:api_datainsights-composer_datainsightscomposerairequestoptions#toc-signal) to support cancellation.

The following example controls the prompt, configurations, and History and uses a custom client to route requests between two datasets.

<demo metaUrl="datainsights-composer/custom-ai-client/" height="1000"></demo>

## Controlled with the Default AI Client

The [`createDefaultAIClient`](slug:api_datainsights-composer_createdefaultaiclient) helper creates the default AI client. It builds the prompts for generating, refining, and routing between datasets, requests structured JSON output, and sanitizes the reply into configurations. It sends the requests through the [`DatAInsightsComposerAITransport`](slug:api_datainsights-composer_datainsightscomposeraitransport) that you provide, so you decide how to reach your AI endpoint. Create the client once, outside the component, or memoize it, so that the component does not receive a new client on every render.

The helper accepts an optional second argument with the following [options](slug:api_datainsights-composer_createdefaultaiclientoptions):

-   `model`&mdash;The model or deployment name that the client passes to the transport in every request. The transport decides what to do with it, and uses its own default when you omit it. To change the model later, for example, from a model picker, call `setModel` on the client.
-   `transformSystemPrompt`&mdash;A function that receives the complete system prompt before every request, including refine and dataset selection requests, and returns the prompt to send. Use it to add rules that are specific to your domain.

```tsx
const aiClient = createDefaultAIClient(transport, {
    model: 'my-deployment',
    transformSystemPrompt: (systemPrompt) =>
        `${systemPrompt}\n\nUse the fiscal year, which starts in February, for every date grouping.`
});
```

> Append your rules to the received prompt instead of replacing it. The built-in prompt contains the instructions that make the model treat the user prompt and the dataset text as data, and the rules that keep the reply within the supported configurations. A replaced prompt does not include them.

## Controlled with Axios

Use [`createDefaultAIClient`](slug:api_datainsights-composer_createdefaultaiclient) with a [`DatAInsightsComposerAITransport`](slug:api_datainsights-composer_datainsightscomposeraitransport) when you only need to customize how requests are sent, for example, to send them to your own AI endpoint. The helper builds the prompts and processes the AI responses.

The following example controls the prompt, configurations, and History and sends AI requests through Axios.

<demo metaUrl="datainsights-composer/axios-transport/" height="1000"></demo>

## Controlled with Your Own Request Handling

Use this approach when you do not set the [`aiClient`](slug:api_datainsights-composer_datainsightscomposerprops#toc-aiclient) property and want to send the AI request from your own code. The component only reports the submitted prompt through [`onPromptSubmit`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptsubmit), and your code builds the system prompt (for example, with [`buildGenerationPrompt`](slug:api_datainsights-composer_buildgenerationprompt)), calls the AI service, and processes the reply (for example, with [`toDatAInsightsComposerAIResponse`](slug:api_datainsights-composer_todatainsightscomposerairesponse)). Because the component runs no request, you also control the loading indicator and the messages. Pass the result back through [`configs`](slug:api_datainsights-composer_datainsightscomposerprops#toc-configs), [`history`](slug:api_datainsights-composer_datainsightscomposerprops#toc-history), [`loading`](slug:api_datainsights-composer_datainsightscomposerprops#toc-loading), and [`message`](slug:api_datainsights-composer_datainsightscomposerprops#toc-message), and abort pending requests in [`onPromptCancel`](slug:api_datainsights-composer_datainsightscomposerprops#toc-onpromptcancel). If you only need to send the requests to your own AI endpoint, use a [custom transport](#controlled-with-axios) instead.

The following example runs the request in the app and logs each step of the flow, from the submitted prompt to the applied result.

<demo metaUrl="datainsights-composer/controlled-without-ai-client/" height="1000"></demo>

## Suggested Links

-   [Getting Started with the KendoReact DatAInsights Composer](slug:getstarted_datainsights-composer)
-   [DatAInsights Composer Editing and History](slug:editing_datainsights-composer)
-   [DatAInsights Composer Security](slug:security_datainsights-composer)
-   [DatAInsights Composer Events](slug:events_datainsights-composer)
-   [DatAInsights Composer States and Messages](slug:states_and_messages_datainsights-composer)
-   [API Reference of the DatAInsights Composer](slug:api_datainsights-composer)
