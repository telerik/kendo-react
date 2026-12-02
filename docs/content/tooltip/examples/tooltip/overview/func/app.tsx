import * as React from 'react';
import { Tooltip, TooltipHandle } from '@progress/kendo-react-tooltip';

import './styles.css';

const mapUrl = (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/tooltips/world-map.jpg';

const App = () => {
    const tooltipRef = React.useRef<TooltipHandle>(null);
    const firstSpanRef = React.useRef<HTMLSpanElement>(null);

    React.useEffect(() => {
        if (tooltipRef.current && firstSpanRef.current) {
            tooltipRef.current.handleMouseOver({ target: firstSpanRef.current });
        }
    }, []);

    return (
        <Tooltip ref={tooltipRef} anchorElement="target" position="top">
            <div id="agglomerations" style={{ backgroundImage: `url('${mapUrl}')` }}>
                <span ref={firstSpanRef} title="Canton - 26,300,000" id="canton" />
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
    );
};

export default App;
