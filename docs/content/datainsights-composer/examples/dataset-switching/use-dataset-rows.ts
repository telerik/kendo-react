import * as React from 'react';
import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';
import { datasetDescriptors, datasetRows } from './data';

const INITIAL_DATASET_IDS = ['sales_orders', 'sales_persons'];
const SIMULATED_LOAD_DELAY_MS = 350;

export const useDatasetRows = () => {
    const [loadedRows, setLoadedRows] = React.useState<Record<string, object[]>>(() =>
        Object.fromEntries(INITIAL_DATASET_IDS.map((id) => [id, datasetRows[id]]))
    );
    const loadedRowsRef = React.useRef(loadedRows);
    const pendingLoadsRef = React.useRef(new Map<string, Promise<object[]>>());

    const datasets = React.useMemo<DatasetDescriptor[]>(
        () =>
            datasetDescriptors.map((descriptor) =>
                descriptor.id in loadedRows ? { ...descriptor, data: loadedRows[descriptor.id] } : descriptor
            ),
        [loadedRows]
    );

    // A real app would request the rows from a server here.
    const load = React.useCallback((id: string): Promise<object[]> => {
        if (id in loadedRowsRef.current) {
            return Promise.resolve(loadedRowsRef.current[id]);
        }

        const pending = pendingLoadsRef.current.get(id);
        if (pending) {
            return pending;
        }

        const rows = datasetRows[id];
        if (!rows) {
            return Promise.resolve([]);
        }

        const request = new Promise<object[]>((resolve) => {
            window.setTimeout(() => resolve(rows), SIMULATED_LOAD_DELAY_MS);
        })
            .then((loaded) => {
                const next = { ...loadedRowsRef.current, [id]: loaded };
                loadedRowsRef.current = next;
                setLoadedRows(next);

                return loaded;
            })
            .finally(() => pendingLoadsRef.current.delete(id));

        pendingLoadsRef.current.set(id, request);

        return request;
    }, []);

    const ensureLoaded = React.useCallback(
        (ids: Iterable<string | undefined>) => {
            for (const id of new Set(ids)) {
                if (id !== undefined) {
                    void load(id);
                }
            }
        },
        [load]
    );

    return { datasets, load, ensureLoaded };
};
