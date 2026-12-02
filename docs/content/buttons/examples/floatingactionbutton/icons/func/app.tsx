import * as React from 'react';
import { FloatingActionButton } from '@progress/kendo-react-buttons';
import './styles.css';

const App = () => {
    return (
        <div>
            <link rel="stylesheet" href="https://unpkg.com/@progress/kendo-font-icons@5/dist/index.css" />
            <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.5.0/css/font-awesome.min.css" />
            <FloatingActionButton icon="bell" text="Kendo font icon" className="static-fab" />
            <FloatingActionButton iconClass="fa fa-bell" text="Font Awesome icon" className="static-fab" />
        </div>
    );
};

export default App;
