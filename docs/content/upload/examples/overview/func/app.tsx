import * as React from 'react';

import { Upload, UploadFileRestrictions } from '@progress/kendo-react-upload';
import { SvgIcon } from '@progress/kendo-react-common';
import {
    uploadIcon,
    filePdfIcon,
    fileWordIcon,
    fileExcelIcon,
    fileImageIcon,
    fileAudioIcon
} from '@progress/kendo-svg-icons';

import './styles.css';

const restrictions: UploadFileRestrictions = {
    allowedExtensions: ['.pdf', '.docx', '.xlsx', '.jpg', '.mp3'],
    maxFileSize: 26214400
};

const App = () => {
    return (
        <div className="demo-container">
            <div className="upload-section">
                <div className="section-header">
                    <div className="section-icon">
                        <SvgIcon icon={uploadIcon} size="xlarge" />
                    </div>
                    <div className="section-header-text">
                        <h3 className="section-title">Upload Documents</h3>
                        <span className="section-subtitle">Drag and drop or browse to upload</span>
                    </div>
                </div>

                <Upload
                    multiple={true}
                    defaultFiles={[]}
                    restrictions={restrictions}
                    withCredentials={false}
                    saveUrl={'https://demos.telerik.com/service/v2/odata/upload/save'}
                    removeUrl={'https://demos.telerik.com/service/v2/odata/upload/remove'}
                />

                <div className="restrictions-info">
                    <div className="file-types">
                        <span className="file-type-badge">
                            <SvgIcon icon={filePdfIcon} size="medium" /> PDF
                        </span>
                        <span className="file-type-badge">
                            <SvgIcon icon={fileWordIcon} size="medium" /> DOCX
                        </span>
                        <span className="file-type-badge">
                            <SvgIcon icon={fileExcelIcon} size="medium" /> XLSX
                        </span>
                        <span className="file-type-badge">
                            <SvgIcon icon={fileImageIcon} size="medium" /> JPG
                        </span>
                        <span className="file-type-badge">
                            <SvgIcon icon={fileAudioIcon} size="medium" /> MP3
                        </span>
                    </div>
                    <span className="info-detail">Max 25 MB per file</span>
                </div>
            </div>
        </div>
    );
};

export default App;
