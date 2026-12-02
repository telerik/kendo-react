import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { SelectDescriptor } from '@progress/kendo-react-data-tools';
import { PDFExport } from '@progress/kendo-react-pdf';
import { Grid, GridColumn, GridSelectionChangeEvent } from '@progress/kendo-react-grid';

const shipments = [
    { id: 1, destination: 'Denver', pallets: 18 },
    { id: 2, destination: 'Chicago', pallets: 24 },
    { id: 3, destination: 'Boston', pallets: 12 },
    { id: 4, destination: 'Seattle', pallets: 31 },
    { id: 5, destination: 'Austin', pallets: 16 }
];

const App = () => {
    const exporter = React.useRef<PDFExport>(null);
    const [selectedState, setSelectedState] = React.useState<SelectDescriptor>({});
    const selectedShipments = shipments.filter((shipment) => selectedState[shipment.id]);

    const selectionChange = (event: GridSelectionChangeEvent) => {
        setSelectedState(event.select);
    };

    return (
        <>
            <Button type="button" onClick={() => exporter.current?.save()} disabled={!selectedShipments.length}>
                Export selected rows
            </Button>
            <Grid
                data={shipments}
                dataItemKey="id"
                select={selectedState}
                selectable={{ enabled: true, mode: 'multiple' }}
                onSelectionChange={selectionChange}
                style={{ marginTop: '16px' }}
            >
                <GridColumn field="destination" title="Destination" />
                <GridColumn field="pallets" title="Pallets" />
            </Grid>
            <div style={{ left: '-10000px', position: 'absolute', top: 0 }}>
                <PDFExport ref={exporter} fileName="selected-shipments.pdf" paperSize="A4" margin="1cm">
                    <div style={{ width: '500px' }}>
                        <Grid data={selectedShipments}>
                            <GridColumn field="destination" title="Destination" />
                            <GridColumn field="pallets" title="Pallets" />
                        </Grid>
                    </div>
                </PDFExport>
            </div>
        </>
    );
};

export default App;
