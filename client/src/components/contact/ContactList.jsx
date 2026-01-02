import { useEffect } from 'react';
import { useContact } from '../../hooks/useContact';
import ContactTable from './ContactTable';

const ContactList = ({ refreshKey }) => {
    const {
        contacts,
        loading,
        error,
        getAllContacts,
        removeContact,
        sortConfig,
        handleSort
    } = useContact();

    useEffect(() => {
        getAllContacts();
    }, [refreshKey, getAllContacts, sortConfig]);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this contact?')) return;
        await removeContact(id);
    };

    if (loading && contacts.length === 0) return <div className="text-center text-gray-600">Loading contacts...</div>;
    if (error) return <div className="text-center text-red-500">{error}</div>;

    return (
        <div className="bg-white shadow-md rounded-lg p-6 w-full">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Contacts ({contacts.length})</h2>

            {contacts.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No contacts found.</p>
            ) : (
                <ContactTable
                    contacts={contacts}
                    sortConfig={sortConfig}
                    onSort={handleSort}
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
};

export default ContactList;

