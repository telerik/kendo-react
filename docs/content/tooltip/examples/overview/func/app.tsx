import * as React from 'react';
import { Tooltip, Popover, PopoverActionsBar } from '@progress/kendo-react-tooltip';
import { Button, ButtonHandle } from '@progress/kendo-react-buttons';

import './styles.css';

const mapUrl = (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/tooltips/world-map.jpg';

const App = () => {
    const anchor = React.useRef<ButtonHandle>(null);
    const [show, setShow] = React.useState(false);

    const onClick = React.useCallback(() => {
        setShow((prev) => !prev);
    }, []);

    return (
        <div className="example-wrapper">
            <p className="instructions">Hover over the yellow dots or click the &apos;Summary&apos; button.</p>
            <Tooltip anchorElement="target" position="top">
                <div id="agglomerations" style={{ backgroundImage: `url('${mapUrl}')` }}>
                    <span title="Canton - 26,300,000" id="canton" />
                    <span title="Jakarta - 25,800,000" id="jakarta" />
                    <span title="Mexico City - 23,500,000" id="mexico" />
                    <span title="Delhi - 23,500,000" id="delhi" />
                    <span title="Karachi - 22,100,000" id="karachi" />
                    <span title="New York - 21,500,000" id="newyork" />
                    <span title="Sao Paulo - 21,300,000" id="saopaolo" />
                    <span title="Mumbay/Bombay - 21,100,000" id="bombay" />
                    <span title="Los Angeles - 17,100,000" id="losangeles" />
                    <span title="Osaka - 16,800,000" id="osaka" />
                    <span title="Moscow - 16,200,000" id="moscow" />
                </div>
            </Tooltip>
            <Button ref={anchor} className="summary-btn" themeColor="primary" onClick={onClick}>
                Summary
            </Button>
            <Popover
                show={show}
                anchor={anchor.current && anchor.current.element}
                title={<em>Top 3 biggest agglomerations:</em>}
            >
                <table style={{ width: '100%' }}>
                    <tbody>
                        <tr>
                            <th>Rank</th>
                            <th>City</th>
                            <th>Population</th>
                        </tr>
                        <tr>
                            <td>1.</td>
                            <td>Canton</td>
                            <td>26,300,000</td>
                        </tr>
                        <tr>
                            <td>2.</td>
                            <td>Jakarta</td>
                            <td>25,800,000</td>
                        </tr>
                        <tr>
                            <td>3.</td>
                            <td>Mexico City</td>
                            <td>23,500,000</td>
                        </tr>
                    </tbody>
                </table>
                <PopoverActionsBar>
                    <Button onClick={onClick} fillMode="flat">
                        Close
                    </Button>
                </PopoverActionsBar>
            </Popover>
        </div>
    );
};

export default App;
