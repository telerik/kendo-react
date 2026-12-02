import * as React from 'react';
import { Chart, ChartLegend, ChartSeries, ChartSeriesItem } from '@progress/kendo-react-charts';

interface Channel {
    name: string;
    value: number;
    color: string;
    visible: boolean;
}

const initialChannels: Channel[] = [
    { name: 'Hydroelectric', value: 17.5, color: '#ff6358', visible: true },
    { name: 'Nuclear', value: 23.8, color: '#ffd246', visible: true },
    { name: 'Coal', value: 11.8, color: '#78d237', visible: true },
    { name: 'Solar', value: 5.2, color: '#28b4c8', visible: true },
    { name: 'Wind', value: 22.5, color: '#2d73f5', visible: true },
    { name: 'Other', value: 19.2, color: '#aa46be', visible: true }
];

const App = () => {
    const [channels, setChannels] = React.useState(initialChannels);
    const chartRef = React.useRef<Chart | null>(null);

    const toggleChannel = (channelName: string) => {
        setChannels((currentChannels) =>
            currentChannels.map((channel) =>
                channel.name === channelName ? { ...channel, visible: !channel.visible } : channel
            )
        );
    };

    const toggleHighlight = (isHighlighted: boolean, channelName: string) => {
        chartRef.current?.chartInstance?.toggleHighlight(
            isHighlighted,
            (point: { category?: string }) => point.category === channelName
        );
    };

    const handleLegendKeyDown = (event: React.KeyboardEvent<HTMLLIElement>, channelName: string) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggleChannel(channelName);
        }
    };

    return (
        <div>
            <Chart ref={chartRef}>
                <ChartLegend visible={false} />
                <ChartSeries>
                    <ChartSeriesItem
                        type="donut"
                        data={channels.filter((channel) => channel.visible)}
                        categoryField="name"
                        field="value"
                        colorField="color"
                    />
                </ChartSeries>
            </Chart>
            <ul
                aria-label="Energy source legend"
                style={{
                    display: 'grid',
                    gap: '8px',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    listStyle: 'none',
                    margin: '16px 0 0',
                    padding: 0
                }}
            >
                {channels.map((channel) => (
                    <li
                        key={channel.name}
                        role="button"
                        tabIndex={0}
                        aria-pressed={channel.visible}
                        onClick={() => toggleChannel(channel.name)}
                        onKeyDown={(event) => handleLegendKeyDown(event, channel.name)}
                        onMouseEnter={() => toggleHighlight(true, channel.name)}
                        onMouseLeave={() => toggleHighlight(false, channel.name)}
                        style={{
                            alignItems: 'center',
                            backgroundColor: channel.visible ? '#f5f5f5' : '#fff',
                            border: `1px solid ${channel.visible ? '#d4d4d4' : '#e8e8e8'}`,
                            cursor: 'pointer',
                            display: 'flex',
                            gap: '10px',
                            minHeight: '44px',
                            opacity: channel.visible ? 1 : 0.55,
                            padding: '6px 10px'
                        }}
                    >
                        <span
                            aria-hidden="true"
                            style={{
                                backgroundColor: channel.color,
                                flex: '0 0 28px',
                                height: '28px',
                                width: '28px'
                            }}
                        />
                        {channel.name}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default App;
