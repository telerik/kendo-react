import * as React from 'react';

import { Button, ButtonGroup } from '@progress/kendo-react-buttons';
import { boldIcon, italicIcon, underlineIcon, SVGIcon } from '@progress/kendo-svg-icons';

interface FormatItem {
    id: number;
    text: string;
    svgIcon: SVGIcon;
    selected: boolean;
}

const initialFormats: FormatItem[] = [
    { id: 1, text: 'Bold', svgIcon: boldIcon, selected: false },
    { id: 2, text: 'Italic', svgIcon: italicIcon, selected: true },
    { id: 3, text: 'Underline', svgIcon: underlineIcon, selected: false }
];

const App = () => {
    const [formats, setFormats] = React.useState<FormatItem[]>(initialFormats);

    const selectedFormats = formats.filter((format) => format.selected).map((format) => format.text);

    const toggleFormat = (id: number) => {
        setFormats((previous) =>
            previous.map((format) => (format.id === id ? { ...format, selected: !format.selected } : format))
        );
    };

    return (
        <div className="example-wrapper">
            <p>Selected formats: {selectedFormats.length ? selectedFormats.join(', ') : 'None'}</p>
            <ButtonGroup>
                {formats.map((format) => (
                    <Button
                        key={format.id}
                        togglable={true}
                        selected={format.selected}
                        svgIcon={format.svgIcon}
                        onClick={() => toggleFormat(format.id)}
                    >
                        {format.text}
                    </Button>
                ))}
            </ButtonGroup>
        </div>
    );
};

export default App;
