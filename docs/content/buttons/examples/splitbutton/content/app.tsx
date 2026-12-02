import * as React from 'react';
import { SplitButton, SplitButtonItem } from '@progress/kendo-react-buttons';
import { SvgIcon } from '@progress/kendo-react-common';
import { saveIcon, uploadIcon } from '@progress/kendo-svg-icons';

const App = () => (
    <div className="row example-wrapper">
        <div className="col-xs-12 col-sm-6 example-col">
            <p>Prefix</p>
            <SplitButton text="Save" prefix={<SvgIcon icon={saveIcon} />}>
                <SplitButtonItem text="Save as" />
                <SplitButtonItem text="Save a copy" />
            </SplitButton>
        </div>
        <div className="col-xs-12 col-sm-6 example-col">
            <p>Suffix</p>
            <SplitButton text="Upload" suffix={<SvgIcon icon={uploadIcon} />}>
                <SplitButtonItem text="Upload a file" />
                <SplitButtonItem text="Upload a folder" />
            </SplitButton>
        </div>
    </div>
);

export default App;
