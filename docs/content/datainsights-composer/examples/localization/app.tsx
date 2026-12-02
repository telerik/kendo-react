import * as React from 'react';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import type { DropDownListChangeEvent } from '@progress/kendo-react-dropdowns';
import { LocalizationProvider, loadMessages } from '@progress/kendo-react-intl';
import {
    applyButton,
    browseDataSourcesButton,
    confirmButton,
    DatAInsightsComposer,
    discardActionText,
    discardButton,
    generateButton,
    generatingButton,
    generatingMessage,
    historyButton,
    historyHeading,
    historyToday,
    label,
    promptPlaceholder,
    refineButton,
    refineFieldLabel,
    refinePlaceholder,
    removeButton,
    stopButton,
    title,
    tryAgainButton
} from '@progress/kendo-react-datainsights-composer';
import { aiClient } from './ai-client';
import { datasets } from './data';

loadMessages(
    {
        [label]: 'Générateur de rapports IA',
        [title]: 'Que souhaitez-vous explorer ?',
        [promptPlaceholder]: 'p. ex. « Afficher le chiffre d’affaires par région »',
        [refinePlaceholder]: 'p. ex. « Grouper par catégorie »',
        [refineFieldLabel]: 'Affiner ce rapport',
        [generatingMessage]: 'Génération du rapport...',
        [generateButton]: 'Générer',
        [applyButton]: 'Générer',
        [tryAgainButton]: 'Générer',
        [stopButton]: 'Arrêter la génération',
        [generatingButton]: 'Génération',
        [refineButton]: 'Affiner',
        [confirmButton]: 'Confirmer',
        [discardActionText]: 'Annuler',
        [discardButton]: 'Annuler',
        [removeButton]: 'Supprimer',
        [historyButton]: 'Historique',
        [historyHeading]: 'Historique des versions',
        [historyToday]: "Aujourd'hui, {0}",
        [browseDataSourcesButton]: 'Source de données'
    },
    'fr-FR'
);

const LANGUAGES = [
    { text: 'English', value: 'en-US' },
    { text: 'Français', value: 'fr-FR' }
];

const SAMPLE_PROMPTS: Record<string, string> = {
    'en-US': 'Show the revenue by region as a column chart',
    'fr-FR': 'Afficher le chiffre d’affaires par région sous forme de graphique à colonnes'
};

const App = () => {
    const [language, setLanguage] = React.useState(LANGUAGES[1]);
    const [prompt, setPrompt] = React.useState(SAMPLE_PROMPTS[LANGUAGES[1].value]);

    const handleLanguageChange = (event: DropDownListChangeEvent) => {
        setLanguage(event.value);
        // Translate the sample prompt only; keep anything the user typed.
        if (Object.values(SAMPLE_PROMPTS).includes(prompt)) {
            setPrompt(SAMPLE_PROMPTS[event.value.value]);
        }
    };

    return (
        <div>
            <DropDownList
                data={LANGUAGES}
                textField="text"
                dataItemKey="value"
                value={language}
                onChange={handleLanguageChange}
                style={{ width: 200, marginBottom: 16 }}
            />
            <LocalizationProvider language={language.value}>
                <DatAInsightsComposer
                    datasets={datasets}
                    aiClient={aiClient}
                    prompt={prompt}
                    onPromptChange={(event) => setPrompt(event.value)}
                />
            </LocalizationProvider>
        </div>
    );
};

export default App;
