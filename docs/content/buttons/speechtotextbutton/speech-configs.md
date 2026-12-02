---
title: Configuration
description: 'Learn how to configure the speech recognition settings of the KendoReact SpeechToTextButton component in a React project.'
components: ['speechtotextbutton']
slug: speech_configs_speechtotextbutton
position: 2
---

# SpeechToTextButton Configuration Options

The [KendoReact SpeechToTextButton](slug:overview_speechtotextbutton) offers various configuration options for controlling how speech recognition works. To enhance the speech recognition experience of the component, you can configure how it handles speech input and provides recognition results.

The SpeechToTextButton provides options for:

-   [Continuous recognition](#continuous-recognition)&mdash;Enable the SpeechToTextButton to keep listening for additional speech input without requiring the user to click the button again.
-   [Interim results](#interim-results)&mdash;Allow the SpeechToTextButton to provide interim results while the user is still speaking.
-   [Multiple recognition alternatives](#multiple-recognition-alternatives)&mdash;Enable the SpeechToTextButton to return multiple recognition alternatives for a given speech input.
-   [Language recognition](#language-recognition)&mdash;Configure the SpeechToTextButton to recognize speech in different languages by specifying a BCP 47 language tag.
The following example combines continuous recognition, interim results, and multiple recognition alternatives.

<demo metaUrl="buttons/speechtotextbutton/combined-features/" height="760"></demo>

## Continuous Recognition

The [`continuous`](slug:api_buttons_speechtotextbuttonprops#continuous) property determines whether recognition continues after it returns a result. It defaults to `false`, so the SpeechToTextButton stops listening after recognizing a single phrase. Set it to `true` to keep listening for additional speech input without requiring the user to click the button again; the browser may still end the session.

```tsx
<SpeechToTextButton continuous={true} onResult={handleResult} />
```

When continuous recognition is enabled:

-   The button remains active and continues listening after recognizing speech.
-   Multiple phrases can be recognized in sequence.
-   The recognition session can continue until the user stops it, an error occurs, or the browser ends it.
-   The `onResult` callback fires for each recognized phrase.

The following example demonstrates continuous recognition.

<demo metaUrl="buttons/speechtotextbutton/continuous-recognition/" height="450"></demo>

## Interim Results

The SpeechToTextButton can provide interim (in-progress) results while the user is still speaking. This feature is useful for creating real-time speech-to-text experiences where users can see their words appear as they speak. For example, when working with voice input in messenger or note taking apps.

By default, the component returns only final results.
To enable interim results, set the [`interimResults`](slug:api_buttons_speechtotextbuttonprops#interimResults) property to `true`:

```tsx
<SpeechToTextButton interimResults={true} onResult={handleResult} />
```

When interim results are enabled:

-   The `onResult` callback fires multiple times during speech recognition.
-   The `isFinal` property of the [`SpeechToTextResultEvent`](slug:api_buttons_speechtotextresultevent) indicates whether the result is final or interim.
-   Interim results may change as the recognition engine processes more audio.
-   Final results are provided when the engine has completed processing a phrase.

To handle interim results, check the `isFinal` property on the [`SpeechToTextResultEvent`](slug:api_buttons_speechtotextresultevent):

```tsx
const handleResult = (event: SpeechToTextResultEvent) => {
    if (event.alternatives.length > 0) {
        const transcript = event.alternatives[0].transcript;

        if (event.isFinal) {
            setFinalText((prev) => prev + transcript + ' ');
            setInterimText('');
        } else {
            setInterimText(transcript);
        }
    }
};
```

The following example demonstrates the interim results functionality.

<demo metaUrl="buttons/speechtotextbutton/interim-results/" height="700"></demo>

## Multiple Recognition Alternatives

The speech recognition engine can provide multiple alternative transcripts for the same audio input. This is useful when you want to give users choices or implement custom logic to select the best transcript.

To configure the number of transcripts provided, set the [`maxAlternatives`](slug:api_buttons_speechtotextbuttonprops#maxAlternatives):

```tsx
<SpeechToTextButton maxAlternatives={3} onResult={handleResult} />
```

By default, the component requests one transcript. The recognition engine may return fewer alternatives than requested.

Each alternative in the [`SpeechToTextResultEvent`](slug:api_buttons_speechtotextresultevent) `alternatives` array contains:

-   `transcript`&mdash;The recognized text.
-   `confidence`&mdash;A confidence score from `0` to `1` that indicates the engine's certainty.

Process the multiple alternatives in your event handler:

```tsx
const handleResult = (event: SpeechToTextResultEvent) => {
    if (event.alternatives.length > 0) {
        setAllAlternatives(event.alternatives);

        const bestAlternative = event.alternatives.reduce((best, current) =>
            current.confidence > best.confidence ? current : best
        );

        setSelectedTranscript(bestAlternative.transcript);
    }
};
```

The following example demonstrates multiple recognition alternatives.

<demo metaUrl="buttons/speechtotextbutton/multiple-alternatives/" height="850"></demo>

## Language Recognition

The SpeechToTextButton supports recognizing speech in different languages by specifying a [BCP 47](https://tools.ietf.org/html/bcp47) language tag  through the [`lang`](slug:api_buttons_speechtotextbuttonprops#lang) property. This allows you to tailor the speech recognition experience to your application's audience and support multilingual scenarios.

### Language Selection

To configure the language for speech recognition, set the [`lang`](slug:api_buttons_speechtotextbuttonprops#lang) property to a valid BCP 47 language tag (for example, `'en-US'` for American English, `'de-DE'` for German, or `'es-ES'` for Spanish).

```tsx
<SpeechToTextButton lang="es-ES" />
```

By default, the SpeechToTextButton uses `'en-US'` (American English) if no language is specified.

The following example lets you select from sample language tags offered by the demo.

<demo metaUrl="buttons/speechtotextbutton/language-selection/" height="510"></demo>

### Language Support

The demo's language tags are examples, not a complete or guaranteed list. Available languages depend on the speech recognition engine. When [`integrationMode`](slug:api_buttons_speechtotextbuttonprops#integrationmode) is `webSpeech`, refer to the [Web Speech API list of supported languages](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/lang#languages) and [browser compatibility table](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API#browser_compatibility). When `integrationMode` is `none`, a custom provider must handle the language and recognition settings it supports.

## Suggested Links

-   [SpeechToTextButton Integration](slug:integration_speechtotextbutton)
-   [SpeechToTextButton Events](slug:events_speechtotextbutton)
-   [SpeechToTextButton API Reference](slug:api_buttons_speechtotextbuttonprops)
-   [Web Speech API: SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition)
