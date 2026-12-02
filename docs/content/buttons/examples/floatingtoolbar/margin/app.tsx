import * as React from 'react';
import { Button, ButtonGroup, FloatingToolbar, ToolbarItem, ToolbarSeparator } from '@progress/kendo-react-buttons';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import { Slider } from '@progress/kendo-react-inputs';
import {
    alignCenterIcon,
    alignLeftIcon,
    alignRightIcon,
    boldIcon,
    foregroundColorIcon,
    italicIcon,
    underlineIcon
} from '@progress/kendo-svg-icons';

import './styles.css';

const fontSizes = ['12', '14', '16', '18', '24'];

const TextEditorTools = () => (
    <>
        <ToolbarItem>
            <DropDownList data={fontSizes} defaultValue="16" className="margin-size" ariaLabel="Font size" />
        </ToolbarItem>
        <ToolbarSeparator />
        <ToolbarItem>
            <Button fillMode="flat" svgIcon={foregroundColorIcon} title="Font color" />
        </ToolbarItem>
        <ToolbarSeparator />
        <ToolbarItem>
            <ButtonGroup>
                <Button fillMode="flat" svgIcon={boldIcon} title="Bold" togglable={true} />
                <Button fillMode="flat" svgIcon={italicIcon} title="Italic" togglable={true} />
                <Button fillMode="flat" svgIcon={underlineIcon} title="Underline" togglable={true} />
            </ButtonGroup>
        </ToolbarItem>
        <ToolbarSeparator />
        <ToolbarItem>
            <ButtonGroup>
                <Button fillMode="flat" svgIcon={alignLeftIcon} title="Align left" togglable={true} selected={true} />
                <Button fillMode="flat" svgIcon={alignCenterIcon} title="Align center" togglable={true} />
                <Button fillMode="flat" svgIcon={alignRightIcon} title="Align right" togglable={true} />
            </ButtonGroup>
        </ToolbarItem>
    </>
);

const App = () => {
    const [margin, setMargin] = React.useState(16);

    return (
        <div className="margin-demo">
            <div className="margin-configurator">
                <span className="margin-config-label">Margin</span>
                <Slider
                    className="margin-slider"
                    ariaLabel="Margin"
                    min={0}
                    max={200}
                    step={4}
                    value={margin}
                    onChange={(event) => setMargin(Math.round(event.value))}
                />
                <span className="margin-config-value">{margin}px</span>
            </div>
            <FloatingToolbar
                key={margin}
                className="margin-toolbar"
                containerAlign={{ horizontal: 'center', vertical: 'bottom' }}
                margin={{ horizontal: 0, vertical: margin }}
                ariaLabel="Text formatting tools"
            >
                <TextEditorTools />
            </FloatingToolbar>
        </div>
    );
};

export default App;
