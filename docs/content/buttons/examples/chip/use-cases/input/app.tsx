import * as React from 'react';
import { Chip } from '@progress/kendo-react-buttons';
import { AutoComplete, AutoCompleteChangeEvent } from '@progress/kendo-react-dropdowns';
import './styles.css';

const contacts: string[] = ['Pedro Afonso', 'Maria Shore', 'Thomas Hardy', 'Christina Berg', 'Paula Wilson'];

const App = () => {
    const [selectedContacts, setSelectedContacts] = React.useState<string[]>([contacts[1]]);
    const [autoCompleteValue, setAutoCompleteValue] = React.useState('');

    const filteredContacts = contacts.filter((contact) =>
        contact.toLowerCase().includes(autoCompleteValue.toLowerCase())
    );

    const handleChange = (event: AutoCompleteChangeEvent) => {
        const value = event.value as string;

        if (contacts.includes(value)) {
            if (!selectedContacts.includes(value)) {
                setSelectedContacts((prev) => [...prev, value]);
            }
            setAutoCompleteValue('');
        } else {
            setAutoCompleteValue(value);
        }
    };

    const handleRemove = (contact: string) => {
        setSelectedContacts((prev) => prev.filter((c) => c !== contact));
    };

    return (
        <>
            {selectedContacts.map((contact) => (
                <Chip
                    key={contact}
                    text={contact}
                    value={contact}
                    removable={true}
                    onRemove={() => handleRemove(contact)}
                />
            ))}
            <AutoComplete
                className="contacts"
                data={filteredContacts}
                value={autoCompleteValue}
                onChange={handleChange}
                placeholder="To: Email Address*"
                ariaLabel="Contacts"
            />
        </>
    );
};

export default App;
