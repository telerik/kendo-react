import * as React from 'react';
import { Grid, GridColumn as Column } from '@progress/kendo-react-grid';

const employees = [
    {
        name: 'Avery Chen',
        role: 'Product Designer',
        department: 'Product',
        office: 'Boston'
    },
    {
        name: 'Samira Patel',
        role: 'Frontend Developer',
        department: 'Engineering',
        office: 'Toronto'
    },
    {
        name: 'Jordan Kim',
        role: 'Customer Success Manager',
        department: 'Customer Success',
        office: 'Austin'
    },
    {
        name: 'Morgan Rivera',
        role: 'Account Executive',
        department: 'Sales',
        office: 'Denver'
    },
    {
        name: 'Taylor Brooks',
        role: 'Content Strategist',
        department: 'Marketing',
        office: 'Seattle'
    },
    {
        name: 'Casey Nguyen',
        role: 'Software Engineer',
        department: 'Engineering',
        office: 'Boston'
    },
    {
        name: 'Riley Morgan',
        role: 'People Operations Partner',
        department: 'Human Resources',
        office: 'Toronto'
    },
    {
        name: 'Drew Williams',
        role: 'Financial Analyst',
        department: 'Finance',
        office: 'Chicago'
    }
];

const App = (): React.JSX.Element => (
    <Grid data={employees} autoProcessData={true} filterable={true}>
        <Column field="name" title="Employee" />
        <Column field="role" title="Role" />
        <Column field="department" title="Department" />
        <Column field="office" title="Office" />
    </Grid>
);

export default App;
