import * as React from 'react';

import { ProgressBar } from '@progress/kendo-react-progressbars';

import './styles.css';

interface UploadFile {
    name: string;
    size: string;
    progress: number;
    status: 'uploading' | 'complete' | 'paused';
}

const initialFiles: UploadFile[] = [
    { name: 'project-proposal.pdf', size: '4.2 MB', progress: 100, status: 'complete' },
    { name: 'quarterly-report.xlsx', size: '12.8 MB', progress: 68, status: 'uploading' },
    { name: 'presentation-final.pptx', size: '34.5 MB', progress: 35, status: 'uploading' },
    { name: 'design-assets.zip', size: '156 MB', progress: 12, status: 'uploading' },
    { name: 'meeting-notes.docx', size: '1.1 MB', progress: 45, status: 'paused' }
];

const getProgressStyle = (file: UploadFile): React.CSSProperties => {
    if (file.status === 'complete') { return { background: 'var(--kendo-color-success)' }; }
    if (file.status === 'paused') { return { background: 'var(--kendo-color-warning)' }; }
    return {};
};

const getFileDetail = (file: UploadFile): string => {
    if (file.status === 'complete') { return `${file.size} — Done`; }
    if (file.status === 'paused') { return `${file.size} — Paused`; }
    return file.size;
};

const App = () => {
    const [files, setFiles] = React.useState<UploadFile[]>(initialFiles);

    const completedCount = files.filter((f) => f.status === 'complete').length;

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setFiles((prev) =>
                prev.map((f) => {
                    if (f.status !== 'uploading') { return f; }
                    const newProgress = Math.min(100, f.progress + Math.floor(Math.random() * 6) + 2); // NOSONAR
                    return {
                        ...f,
                        progress: newProgress,
                        status: newProgress >= 100 ? ('complete' as const) : ('uploading' as const)
                    };
                })
            );
        }, 800);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="demo-container">
            <div className="upload-header">
                <h3 className="upload-title">File Uploads</h3>
                <span className="upload-summary">{completedCount} / {files.length} complete</span>
            </div>

            <div className="file-list">
                {files.map((file) => (
                    <div key={file.name} className="file-item">
                        <div className="file-meta">
                            <span className="file-name">{file.name}</span>
                            <span className="file-detail">{getFileDetail(file)}</span>
                        </div>
                        <ProgressBar
                            value={file.progress}
                            animation={true}
                            progressStyle={getProgressStyle(file)}
                            labelPlacement="end"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default App;
