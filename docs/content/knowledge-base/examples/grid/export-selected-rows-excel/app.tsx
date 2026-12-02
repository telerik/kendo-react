import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { SelectDescriptor } from '@progress/kendo-react-data-tools';
import { ExcelExport } from '@progress/kendo-react-excel-export';
import { Grid, GridColumn, GridSelectionChangeEvent, GridToolbar } from '@progress/kendo-react-grid';

const shipments = [
    { id: 1, destination: 'Denver', pallets: 18 },
    { id: 2, destination: 'Chicago', pallets: 24 },
    { id: 3, destination: 'Boston', pallets: 12 },
    { id: 4, destination: 'Seattle', pallets: 31 },
    { id: 5, destination: 'Austin', pallets: 16 }
];

const App = () => {
    const exporter = React.useRef<ExcelExport>(null);
    const [selectedState, setSelectedState] = React.useState<SelectDescriptor>({});
    const selectedShipments = shipments.filter((shipment) => selectedState[shipment.id]);

    const selectionChange = (event: GridSelectionChangeEvent) => {
        setSelectedState(event.select);
    };

    const exportSelectedRows = () => {
        if (exporter.current) {
            exporter.current.save(selectedShipments);
        }
    };

    return (
        <ExcelExport ref={exporter} fileName="selected-shipments.xlsx">
            <Grid
                data={shipments}
                dataItemKey="id"
                select={selectedState}
                selectable={{ enabled: true, mode: 'multiple' }}
                onSelectionChange={selectionChange}
                style={{ marginTop: '16px' }}
            >
                <GridToolbar>
                    <Button type="button" onClick={exportSelectedRows} disabled={!selectedShipments.length}>
                        Export selected rows
                    </Button>
                </GridToolbar>
                <GridColumn field="destination" title="Destination" />
                <GridColumn field="pallets" title="Pallets" />
            </Grid>
        </ExcelExport>
    );
};

export default App;
