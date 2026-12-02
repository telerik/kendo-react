import * as React from 'react';
import { Grid, GridColumn } from '@progress/kendo-react-grid';
import { Button } from '@progress/kendo-react-buttons';
import {
    Upload,
    UploadFileInfo,
    UploadOnAddEvent,
    UploadOnRemoveEvent,
    UploadOnProgressEvent,
    UploadOnStatusChangeEvent
} from '@progress/kendo-react-upload';
import { toCSVBlob } from '@progress/kendo-csv';
import { saveAs } from '@progress/kendo-file-saver';

type CsvRecord = Record<string, string>;

const sampleRecords: CsvRecord[] = [
    { ProductName: 'Chai', Category: 'Beverages', UnitPrice: '18' },
    { ProductName: 'Chang', Category: 'Beverages', UnitPrice: '19' },
    { ProductName: 'Aniseed Syrup', Category: 'Condiments', UnitPrice: '10' }
];

// Handles quoted fields, escaped quotes, and line breaks inside quotes. It is not a full CSV parser.
const parseCsv = (text: string): string[][] => {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];

        if (inQuotes) {
            if (char === '"' && text[i + 1] === '"') {
                field += '"';
                i++;
            } else if (char === '"') {
                inQuotes = false;
            } else {
                field += char;
            }
        } else if (char === '"') {
            inQuotes = true;
        } else if (char === ',') {
            row.push(field);
            field = '';
        } else if (char === '\n' || char === '\r') {
            if (char === '\r' && text[i + 1] === '\n') {
                i++;
            }
            row.push(field);
            rows.push(row);
            row = [];
            field = '';
        } else {
            field += char;
        }
    }

    if (field !== '' || row.length > 0) {
        row.push(field);
        rows.push(row);
    }

    return rows;
};

const toRecords = (text: string): CsvRecord[] => {
    const [header, ...rows] = parseCsv(text);

    if (!header) {
        return [];
    }

    return rows
        .filter((row) => row.some((cell) => cell !== ''))
        .map((row) => Object.fromEntries(header.map((name, index) => [name.trim(), row[index] ?? ''])));
};

const App = () => {
    const [files, setFiles] = React.useState<UploadFileInfo[]>([]);
    const [data, setData] = React.useState<CsvRecord[]>(sampleRecords);

    const columns = data.length > 0 ? Object.keys(data[0]) : [];

    const downloadSample = () => {
        const keys = Object.keys(sampleRecords[0]);
        const blob = toCSVBlob({ data: sampleRecords, keys, names: keys });
        saveAs(blob, 'sample.csv');
    };

    const onSaveRequest = (
        uploadedFiles: UploadFileInfo[],
        options: { formData: FormData; requestOptions: unknown },
        onProgress: (uid: string, event: ProgressEvent) => void
    ): Promise<{ uid: string }> => {
        const currentFile = uploadedFiles[0];
        const uid = currentFile.uid;

        return new Promise<{ uid: string }>((resolve, reject) => {
            if (currentFile.validationErrors && currentFile.validationErrors.length > 0) {
                reject({ uid });
                return;
            }

            const reader = new FileReader();

            reader.onload = () => {
                if (typeof reader.result === 'string') {
                    setData(toRecords(reader.result));
                    resolve({ uid });
                } else {
                    reject({ uid });
                }
            };
            reader.onprogress = (event) => onProgress(uid, event);
            reader.onabort = () => reject({ uid });
            reader.onerror = () => reject({ uid });

            reader.readAsText(currentFile.getRawFile!());
        });
    };

    const onRemoveRequest = (uploadedFiles: UploadFileInfo[]): Promise<{ uid: string }> => {
        return Promise.resolve({ uid: uploadedFiles[0].uid });
    };

    return (
        <div>
            <p>Select a CSV file with a header row to load its records into the Grid.</p>
            <Upload
                batch={false}
                multiple={false}
                files={files}
                restrictions={{ allowedExtensions: ['.csv'] }}
                onAdd={(event: UploadOnAddEvent) => setFiles(event.newState)}
                onRemove={(event: UploadOnRemoveEvent) => setFiles(event.newState)}
                onProgress={(event: UploadOnProgressEvent) => setFiles(event.newState)}
                onStatusChange={(event: UploadOnStatusChangeEvent) => setFiles(event.newState)}
                withCredentials={false}
                saveUrl={onSaveRequest}
                removeUrl={onRemoveRequest}
            />
            <p>
                <Button onClick={downloadSample}>Download sample CSV</Button>
            </p>
            <Grid data={data} style={{ height: 250 }}>
                {columns.map((name) => (
                    <GridColumn key={name} field={name} title={name} />
                ))}
            </Grid>
        </div>
    );
};

export default App;
