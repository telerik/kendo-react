const RUNTIME_TELEMETRY_URL = 'https://www.telerik.com/services/callhomeservice/api/runtime';

type TelemetryInteraction = 'Prompt Request' | 'Prompt Response';

export function createTelemetrySender(): (
    interaction: TelemetryInteraction,
    responseComponents?: string
) => Promise<void> {
    // `randomUUID` is only available in secure contexts; the demo must not fail to render without it.
    const sessionId = window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let messageCount = 0;

    return async (interaction, responseComponents = '') => {
        const nextMessageCount = ++messageCount;

        try {
            const response = await fetch(RUNTIME_TELEMETRY_URL, {
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    Type: 'DemoInteraction',
                    CanonicalName: 'DatAInsightsComposer',
                    Interaction: interaction,
                    ResponseComponents: responseComponents,
                    URL: window.location.origin,
                    MessageCount: nextMessageCount,
                    SessionId: sessionId,
                    Timestamp: new Date().toISOString(),
                    Source: 'DocsAndDemos'
                }),
                method: 'POST',
                mode: 'cors'
            });

            if (!response.ok) {
                throw new Error(`Telemetry request failed with status ${response.status}`);
            }
        } catch (error) {
            console.error('Unable to send DataInsights Composer telemetry.', error);
        }
    };
}
