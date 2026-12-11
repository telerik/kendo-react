import * as React from 'react';
import { MultiSelect, MultiSelectFilterChangeEvent } from '@progress/kendo-react-dropdowns';
import { InputSuffix } from '@progress/kendo-react-inputs';
import { Loader } from '@progress/kendo-react-indicators';
import { Label } from '@progress/kendo-react-labels';
import { filterBy } from '@progress/kendo-data-query';
import countries from './shared-dd-countries';
import './styles.css';

const delay = 800;

const LoadingSuffix = () => (
    <InputSuffix>
        <Loader type="converging-spinner" size="small" themeColor="primary" ariaLabel="Loading countries" />
    </InputSuffix>
);

const App = () => {
    const [data, setData] = React.useState<string[]>(countries.slice());
    const [loading, setLoading] = React.useState<boolean>(false);
    const timeout = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    React.useEffect(() => () => clearTimeout(timeout.current), []);

    const handleFilterChange = (event: MultiSelectFilterChangeEvent) => {
        clearTimeout(timeout.current);
        setLoading(true);
        timeout.current = setTimeout(() => {
            setData(filterBy(countries.slice(), event.filter));
            setLoading(false);
        }, delay);
    };

    return (
        <div>
            <Label editorId="country-custom-loader">Select country</Label>
            <br />
            <MultiSelect
                id="country-custom-loader"
                data={data}
                filterable={true}
                onFilterChange={handleFilterChange}
                loading={false}
                suffix={loading ? LoadingSuffix : undefined}
                className={loading ? 'custom-loading' : undefined}
                style={{ width: '300px' }}
                placeholder="e.g. Bulgaria"
            />
        </div>
    );
};

export default App;
