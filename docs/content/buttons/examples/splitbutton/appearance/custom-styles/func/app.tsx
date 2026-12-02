import * as React from 'react';
import { SplitButton } from '@progress/kendo-react-buttons';
import { saveIcon, uploadIcon } from '@progress/kendo-svg-icons';
import './styles.css';

const items = [{ text: 'Save as' }, { text: 'Upload to drive', svgIcon: uploadIcon }];

const App = () => (
    <div className="k-d-flex k-justify-content-center k-align-items-center" style={{ gap: 32 }}>
        <SplitButton text="Save" svgIcon={saveIcon} items={items} buttonClass="custom-main-button" />
        <SplitButton text="Save" svgIcon={saveIcon} items={items} className="custom-split-button" />
    </div>
);

export default App;
