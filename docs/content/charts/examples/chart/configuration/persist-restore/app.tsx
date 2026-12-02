import * as React from 'react';

import { Chart, ChartOptions, LegendItemClickEvent } from '@progress/kendo-react-charts';
import { Button } from '@progress/kendo-react-buttons';
import './styles.css';

const chartOptions: ChartOptions = {
    title: { text: 'Units sold' },
    legend: { visible: true },
    series: [
        { name: 'Fibonacci', type: 'line', data: [1, 2, 3, 5, 8], visible: true },
        { name: 'Exponential', type: 'line', data: [1, 2, 4, 8, 16], visible: true }
    ]
};

const ChartContainer = () => {
    const [options, setOptions] = React.useState(chartOptions);

    const saveConfiguration = () => {
        const configJson = JSON.stringify(options, null, 2);
        localStorage.setItem('chartConfig', configJson);
        alert('Configuration saved to localStorage.');
    };

    const loadConfiguration = () => {
        const configJson = localStorage.getItem('chartConfig');
        if (configJson) {
            const loadedOptions = JSON.parse(configJson);
            setOptions(loadedOptions);
            alert('Configuration loaded from localStorage.');
        } else {
            alert('No configuration found in localStorage.');
        }
    };

    const getConfigJson = () => {
        return JSON.stringify(options, null, 2);
    };

    const onLegendItemClick = (e: LegendItemClickEvent) => {
        setOptions((prevOptions) => ({
            ...prevOptions,
            series: prevOptions.series?.map((item, index) => ({
                ...item,
                visible: index === e.seriesIndex ? !item.visible : item.visible
            }))
        }));
    };

    return (
        <>
            <div className="example-wrapper">
                <div className="main-content">
                    <div className="button-row">
                        <Button themeColor="primary" onClick={saveConfiguration}>
                            Save Configuration
                        </Button>
                        <Button onClick={loadConfiguration}>Load Configuration</Button>
                    </div>

                    <Chart className="chart" options={options} onLegendItemClick={onLegendItemClick}></Chart>
                </div>

                <pre className="json-output">{getConfigJson()}</pre>
            </div>
        </>
    );
};

export default ChartContainer;
