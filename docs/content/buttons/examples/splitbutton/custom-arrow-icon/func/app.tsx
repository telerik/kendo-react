import * as React from 'react';
import { SplitButton, SplitButtonItem } from '@progress/kendo-react-buttons';
import { moreVerticalIcon, printIcon, undoIcon, cancelIcon } from '@progress/kendo-svg-icons';

const App = () => {
    return (
        <SplitButton text="Process Order" arrowButtonSvgIcon={moreVerticalIcon}>
            <SplitButtonItem text="Print Invoice" svgIcon={printIcon} />
            <SplitButtonItem text="Refund" svgIcon={undoIcon} />
            <SplitButtonItem text="Cancel Order" svgIcon={cancelIcon} />
        </SplitButton>
    );
};

export default App;
