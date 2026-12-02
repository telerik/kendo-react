import * as React from 'react';
import { Button, SpeechToTextButton, SpeechToTextResultEvent } from '@progress/kendo-react-buttons';
import { TextArea } from '@progress/kendo-react-inputs';
import './styles.css';

interface Alternative {
    transcript: string;
    confidence: number;
}

const App = () => {
    const [isListening, setIsListening] = React.useState(false);
    const [finalText, setFinalText] = React.useState('');
    const [interimText, setInterimText] = React.useState('');
    const [currentAlternatives, setCurrentAlternatives] = React.useState<Alternative[]>([]);

    const handleResult = (event: SpeechToTextResultEvent) => {
        if (event.alternatives.length === 0) {
            return;
        }

        const bestTranscript = event.alternatives[0].transcript;

        if (event.isFinal) {
            setFinalText((prev) => prev + bestTranscript + ' ');
            setInterimText('');
            setCurrentAlternatives([]);
        } else {
            setInterimText(bestTranscript);
            setCurrentAlternatives(event.alternatives);
        }
    };

    const clearAll = () => {
        setFinalText('');
        setInterimText('');
        setCurrentAlternatives([]);
    };

    return (
        <div className="combined-example">
            <p>
                This demo combines the <code>continuous</code>, <code>interimResults</code>, and{' '}
                <code>maxAlternatives</code> props.
            </p>

            <SpeechToTextButton
                continuous={true}
                interimResults={true}
                maxAlternatives={3}
                themeColor="primary"
                onResult={handleResult}
                onStart={() => setIsListening(true)}
                onEnd={() => setIsListening(false)}
            >
                {isListening ? 'Listening...' : 'Start Advanced Recognition'}
            </SpeechToTextButton>

            <TextArea
                readOnly={true}
                value={finalText + interimText}
                placeholder="Recognition results will appear here..."
                rows={5}
                autoSize={false}
            />

            <div className="info-panel">
                <div>
                    <strong>Status:</strong> {isListening ? 'Listening...' : 'Ready'}
                </div>
                <div>
                    <strong>Final Text:</strong> "{finalText.trim()}"
                </div>
                <div>
                    <strong>Interim Text:</strong> "{interimText}"
                </div>
                <div>
                    <strong>Current Alternatives:</strong> {currentAlternatives.length}
                </div>
                {currentAlternatives.length > 0 && (
                    <div>
                        <strong>Best Confidence:</strong> {(currentAlternatives[0].confidence * 100).toFixed(1)}%
                    </div>
                )}
            </div>

            {currentAlternatives.length > 0 && (
                <div className="alternatives">
                    <h5>Current Alternatives:</h5>
                    {currentAlternatives.map((alt, index) => (
                        <div className="alternative" key={index}>
                            {index + 1}. {alt.transcript} ({(alt.confidence * 100).toFixed(1)}%)
                        </div>
                    ))}
                </div>
            )}

            <Button onClick={clearAll}>Clear All</Button>
        </div>
    );
};

export default App;
