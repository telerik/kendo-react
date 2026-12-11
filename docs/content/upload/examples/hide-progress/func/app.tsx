import * as React from 'react';
import { Upload, UploadFileInfo, UploadFileStatus, UploadListItemProps } from '@progress/kendo-react-upload';
import { Button } from '@progress/kendo-react-buttons';
import { arrowRotateCwIcon, cancelIcon, xIcon } from '@progress/kendo-svg-icons';

const getStatusText = (file: UploadFileInfo): string => {
    if (file.validationErrors && file.validationErrors.length > 0) {
        return 'Invalid file';
    }

    switch (file.status) {
        case UploadFileStatus.Uploading:
            return 'Uploading...';
        case UploadFileStatus.Uploaded:
        case UploadFileStatus.Initial:
            return 'Uploaded';
        case UploadFileStatus.UploadFailed:
            return 'Upload failed';
        case UploadFileStatus.Removing:
            return 'Removing...';
        case UploadFileStatus.RemoveFailed:
            return 'Remove failed';
        default:
            return 'Ready to upload';
    }
};

const ListItemWithoutProgress = (props: UploadListItemProps) => {
    const { files, disabled, onCancel, onRemove, onRetry } = props;

    const handleActionKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.stopPropagation();
        }
    };

    return (
        <>
            {files.map((file) => {
                const uid = file.batchUid || file.uid;
                const isUploading = file.status === UploadFileStatus.Uploading;

                return (
                    <div key={file.uid} className="k-file-single">
                        <span className="k-file-info">
                            <span className="k-file-name" title={file.name}>
                                {file.name}
                            </span>
                            <span className="k-file-validation-message" aria-live="polite">
                                {getStatusText(file)}
                            </span>
                        </span>
                        <span className="k-upload-actions">
                            {file.status === UploadFileStatus.UploadFailed && (
                                <Button
                                    type="button"
                                    fillMode="flat"
                                    size="small"
                                    svgIcon={arrowRotateCwIcon}
                                    title={`Retry ${file.name}`}
                                    aria-label={`Retry ${file.name}`}
                                    disabled={disabled}
                                    onClick={() => onRetry(uid)}
                                    onKeyDown={handleActionKeyDown}
                                />
                            )}
                            <Button
                                type="button"
                                fillMode="flat"
                                size="small"
                                svgIcon={isUploading ? cancelIcon : xIcon}
                                title={`${isUploading ? 'Cancel' : 'Remove'} ${file.name}`}
                                aria-label={`${isUploading ? 'Cancel' : 'Remove'} ${file.name}`}
                                disabled={disabled || file.status === UploadFileStatus.Removing}
                                onClick={() => (isUploading ? onCancel(uid) : onRemove(uid))}
                                onKeyDown={handleActionKeyDown}
                            />
                        </span>
                    </div>
                );
            })}
        </>
    );
};

const App = () => {
    return (
        <Upload
            batch={false}
            multiple={true}
            defaultFiles={[]}
            withCredentials={false}
            listItemUI={ListItemWithoutProgress}
            saveUrl={'https://demos.telerik.com/service/v2/odata/upload/save'}
            removeUrl={'https://demos.telerik.com/service/v2/odata/upload/remove'}
        />
    );
};

export default App;
