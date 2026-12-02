import * as React from 'react';
import { Button, ButtonGroup, FloatingToolbar, FloatingToolbarProps } from '@progress/kendo-react-buttons';
import { boldIcon, italicIcon, underlineIcon } from '@progress/kendo-svg-icons';
import './styles.css';

const fillModes: Array<{ label: string; value: NonNullable<FloatingToolbarProps['fillMode']> }> = [
    { label: 'Solid', value: 'solid' },
    { label: 'Flat', value: 'flat' },
    { label: 'Outline', value: 'outline' }
];

interface FillModeColumnProps {
    label: string;
    fillMode: NonNullable<FloatingToolbarProps['fillMode']>;
}

const FillModeColumn = (props: FillModeColumnProps) => {
    const [anchor, setAnchor] = React.useState<HTMLSpanElement | null>(null);

    return (
        <div className="fill-mode-column">
            <span ref={setAnchor} className="fill-mode-label">
                {props.label}
            </span>
            {anchor && (
                <FloatingToolbar
                    anchor={anchor}
                    position="bottom"
                    margin={{ horizontal: 0, vertical: 8 }}
                    ariaLabel="Text formatting tools"
                    fillMode={props.fillMode}
                >
                    <ButtonGroup>
                        <Button
                            className="k-toolbar-button"
                            fillMode={props.fillMode}
                            svgIcon={boldIcon}
                            title="Bold"
                            togglable={true}
                        />
                        <Button
                            className="k-toolbar-button"
                            fillMode={props.fillMode}
                            svgIcon={italicIcon}
                            title="Italic"
                            togglable={true}
                        />
                        <Button
                            className="k-toolbar-button"
                            fillMode={props.fillMode}
                            svgIcon={underlineIcon}
                            title="Underline"
                            togglable={true}
                        />
                    </ButtonGroup>
                </FloatingToolbar>
            )}
        </div>
    );
};

const App = () => (
    <div className="fill-mode-demo">
        <div className="fill-mode-grid">
            {fillModes.map(({ label, value }) => (
                <FillModeColumn key={value} label={label} fillMode={value} />
            ))}
        </div>
    </div>
);

export default App;
