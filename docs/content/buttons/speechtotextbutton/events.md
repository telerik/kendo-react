---
title: Events
description: 'Handle speech recognition start, result, end, and error events of the KendoReact SpeechToTextButton in React projects.'
components: ['speechtotextbutton']
slug: events_speechtotextbutton
position: 8
---

# SpeechToTextButton Events

The KendoReact SpeechToTextButton provides a set of events that allow you to respond to user interactions and speech recognition states.

Grant microphone access in the browser to try speech recognition in the following example. The demo logs the events and the recognized text as you interact with the SpeechToTextButton.

<demo metaUrl="buttons/speechtotextbutton/events/" height="500"></demo>

## Available Events

The SpeechToTextButton fires the following events:

-   [`onStart`](#onstart)
-   [`onResult`](#onresult)
-   [`onEnd`](#onend)
-   [`onError`](#onerror)

### onStart

The [`onStart`](slug:api_buttons_speechtotextbuttonprops#onstart) event is fired when the user clicks the SpeechToTextButton and the speech recognition process begins.

```jsx
const onStart = () => {
    console.log('Speech recognition started');
    // Update UI to indicate that listening has started
};
```

### onResult

The [`onResult`](slug:api_buttons_speechtotextbuttonprops#onresult) event fires whenever a speech recognition result is available. It receives a [`SpeechToTextResultEvent`](slug:api_buttons_speechtotextresultevent).

The event object contains:

-   [`isFinal`](slug:api_buttons_speechtotextresultevent#isfinal) (boolean)&mdash;Indicates whether this is a final result (`true`) or an interim result (`false`).
-   [`alternatives`](slug:api_buttons_speechtotextresultevent#alternatives) (array)&mdash;An array of alternative results, each with:
    -   `transcript` (string)&mdash;The recognized text.
    -   `confidence` (number)&mdash;A value between 0 and 1 indicating the confidence level of the recognition.

The following snippet shows how to handle final and interim results.

```jsx
const onResult = (event: SpeechToTextResultEvent) => {
    const { isFinal, alternatives } = event;

    if (alternatives.length > 0) {
        const bestMatch = alternatives[0];
        console.log('Transcript:', bestMatch.transcript);
        console.log('Confidence:', bestMatch.confidence);

        if (isFinal) {
            // Process the final result
            processRecognizedText(bestMatch.transcript);
        } else {
            // Handle interim results (optional)
            updateIntermediateUI(bestMatch.transcript);
        }
    }
};
```

For more advanced usage with multiple alternatives and interim results, see [SpeechToTextButton Configuration Options](slug:speech_configs_speechtotextbutton).

### onEnd

The [`onEnd`](slug:api_buttons_speechtotextbuttonprops#onend) event is fired when the speech recognition process ends. This can happen when:

-   The user clicks the button again to stop listening OR
-   The speech recognition system stops automatically after detecting silence.

The following snippet logs the end of recognition.

```jsx
const onEnd = () => {
    console.log('Speech recognition stopped');
    // Update UI to indicate that listening has ended
};
```

### onError

The [`onError`](slug:api_buttons_speechtotextbuttonprops#onerror) event is fired when an error occurs during the speech recognition process, including when microphone access is denied. It receives a [`SpeechToTextErrorEvent`](slug:api_buttons_speechtotexterrorevent) whose [`errorMessage`](slug:api_buttons_speechtotexterrorevent#errormessage) string contains the error reported by the browser.

Common error values include:

-   `no-speech`&mdash;No speech was detected.
-   `aborted`&mdash;The recognition was aborted by the user or system.
-   `audio-capture`&mdash;Audio capture failed (e.g., no microphone available).
-   `network`&mdash;Network communication required for recognition failed.
-   `not-allowed`&mdash;The user denied permission to use the microphone.
-   `service-not-allowed`&mdash;The user denied permission to use the speech recognition service.
-   `bad-grammar`&mdash;There was an error in the grammar or language model.
-   `language-not-supported`&mdash;The language specified is not supported.

The following snippet handles specific error values.

```jsx
const onError = (event: SpeechToTextErrorEvent) => {
    console.error('Speech recognition error:', event.errorMessage);

    // Handle specific error types
    switch (event.errorMessage) {
        case 'not-allowed':
            alert('Please allow microphone access to use speech recognition.');
            break;
        case 'no-speech':
            console.log('No speech detected.');
            break;
        case 'network':
            alert('Network error. Please check your connection.');
            break;
        default:
            console.error('Speech recognition error:', event.errorMessage);
    }
};
```

## Suggested Links

-   [SpeechToTextButton API Reference](slug:api_buttons_speechtotextbuttonprops)
-   [SpeechToTextButton Configuration Options](slug:speech_configs_speechtotextbutton)
-   [SpeechToTextButton Integration](slug:integration_speechtotextbutton)
-   [SpeechToTextButton Appearance](slug:appearance_speechtotextbutton)
