import * as React from 'react';
import { SmartPasteButton } from '@progress/kendo-react-buttons';
import './styles.css';

const App = () => {
    return (
        <div className="button-container">
            <link rel="stylesheet" href="https://unpkg.com/@progress/kendo-font-icons@5/dist/index.css" />
            <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.5.0/css/font-awesome.min.css" />
            <SmartPasteButton icon="paste">Font icon</SmartPasteButton>
            <SmartPasteButton iconClass="fa fa-magic">Icon class</SmartPasteButton>
            <SmartPasteButton imageUrl="https://demos.telerik.com/kendo-ui/content/shared/icons/sports/snowboarding.png">
                Image URL
            </SmartPasteButton>
        </div>
    );
};

export default App;
