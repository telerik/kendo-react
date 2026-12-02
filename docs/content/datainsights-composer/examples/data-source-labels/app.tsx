import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import type { DropDownListChangeEvent } from '@progress/kendo-react-dropdowns';
import { TextBox } from '@progress/kendo-react-inputs';
import { Label } from '@progress/kendo-react-labels';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';
import { arrowRotateCcwIcon, chevronDownIcon, chevronUpIcon } from '@progress/kendo-svg-icons';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

interface DatasetLabelDraft {
    datasetLabel: string;
    fieldLabels: Record<string, string>;
}

const datasetOptions = datasets.map(({ id, label }) => ({ id, label: label ?? id }));

const createLabelDraft = (dataset: DatasetDescriptor): DatasetLabelDraft => ({
    datasetLabel: dataset.label ?? dataset.id,
    fieldLabels: Object.fromEntries(dataset.fields.map((field) => [field.name, field.label ?? field.name]))
});

const createInitialLabelDrafts = (): Record<string, DatasetLabelDraft> =>
    Object.fromEntries(datasets.map((dataset) => [dataset.id, createLabelDraft(dataset)]));

const App = () => {
    const [selectedDatasetId, setSelectedDatasetId] = React.useState(datasetOptions[0].id);
    const [datasetId, setDatasetId] = React.useState<string>();
    const [labelDrafts, setLabelDrafts] = React.useState(createInitialLabelDrafts);
    const [showFields, setShowFields] = React.useState(true);
    const selectedDataset = datasets.find((dataset) => dataset.id === selectedDatasetId) ?? datasets[0];
    const selectedDraft = labelDrafts[selectedDataset.id] ?? createLabelDraft(selectedDataset);
    const selectedOption = datasetOptions.find((option) => option.id === selectedDataset.id);

    // An empty label falls back to the `id` of the dataset or the `name` of the field.
    const previewDatasets: DatasetDescriptor[] = datasets.map((dataset) => {
        const draft = labelDrafts[dataset.id] ?? createLabelDraft(dataset);

        return {
            ...dataset,
            label: draft.datasetLabel.trim() || undefined,
            fields: dataset.fields.map((field) => ({
                ...field,
                label: draft.fieldLabels[field.name]?.trim() || undefined
            }))
        };
    });

    const updateDraft = (update: (draft: DatasetLabelDraft) => DatasetLabelDraft) => {
        setLabelDrafts((current) => ({
            ...current,
            [selectedDataset.id]: update(current[selectedDataset.id] ?? createLabelDraft(selectedDataset))
        }));
    };

    const resetLabels = () => updateDraft(() => createLabelDraft(selectedDataset));

    return (
        <div className="di-labels-demo">
            <section className="di-labels-panel" aria-label="Label settings">
                <div className="di-labels-grid">
                    <div className="di-labels-control">
                        <Label editorId="di-labels-dataset">Dataset</Label>
                        <DropDownList
                            id="di-labels-dataset"
                            size="small"
                            data={datasetOptions}
                            textField="label"
                            dataItemKey="id"
                            value={selectedOption}
                            onChange={(event: DropDownListChangeEvent) => setSelectedDatasetId(event.value.id)}
                        />
                    </div>
                    <div className="di-labels-control">
                        <Label editorId="di-labels-name">Dataset label</Label>
                        <TextBox
                            id="di-labels-name"
                            size="small"
                            value={selectedDraft.datasetLabel}
                            onChange={(event) =>
                                updateDraft((draft) => ({ ...draft, datasetLabel: String(event.value ?? '') }))
                            }
                        />
                    </div>
                </div>

                <div className="di-labels-section-header">
                    <span className="di-labels-section-title">Field labels</span>
                    <div className="di-labels-actions">
                        <Button
                            size="small"
                            fillMode="flat"
                            svgIcon={showFields ? chevronUpIcon : chevronDownIcon}
                            aria-expanded={showFields}
                            aria-controls="di-labels-fields"
                            onClick={() => setShowFields((value) => !value)}
                        >
                            {showFields ? 'Hide' : 'Show'}
                        </Button>
                        <Button size="small" fillMode="flat" svgIcon={arrowRotateCcwIcon} onClick={resetLabels}>
                            Reset
                        </Button>
                    </div>
                </div>

                {showFields && (
                    <div className="di-labels-grid" id="di-labels-fields">
                        {selectedDataset.fields.map((field) => {
                            const inputId = `di-labels-field-${field.name}`;

                            return (
                                <div className="di-labels-control" key={field.name}>
                                    <Label editorId={inputId} className="di-labels-field-name">
                                        {field.name}
                                    </Label>
                                    <TextBox
                                        id={inputId}
                                        size="small"
                                        value={selectedDraft.fieldLabels[field.name] ?? field.name}
                                        onChange={(event) =>
                                            updateDraft((draft) => ({
                                                ...draft,
                                                fieldLabels: {
                                                    ...draft.fieldLabels,
                                                    [field.name]: String(event.value ?? '')
                                                }
                                            }))
                                        }
                                    />
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            <DatAInsightsComposer
                datasets={previewDatasets}
                datasetId={datasetId}
                onDatasetResolve={(event) => setDatasetId(event.datasetId)}
                aiClient={aiClient}
            />
        </div>
    );
};

export default App;
