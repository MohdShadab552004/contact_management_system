import { useState, useCallback } from 'react';
import {
    fetchContacts as fetchContactsApi,
    createContact as createContactApi,
    deleteContact as deleteContactApi
} from '../api/contactApi';

export const useContact = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });

    const getAllContacts = useCallback(async (sortBy, order) => {
        setLoading(true);
        setError(null);
        try {
            // Use provided args or fall back to current sortConfig (useful for manual refresh)
            const querySort = sortBy || sortConfig.key;
            const queryOrder = order || sortConfig.direction;

            const data = await fetchContactsApi(querySort, queryOrder);
            setContacts(data);
        } catch (err) {
            setError(err.message || 'Failed to load contacts');
        } finally {
            setLoading(false);
        }
    }, [sortConfig]);

    const handleSort = useCallback((key) => {
        setSortConfig(prev => {
            let direction = 'asc';
            if (prev.key === key && prev.direction === 'asc') {
                direction = 'desc';
            }
            return { key, direction };
        });
    }, []);

    const addNewContact = useCallback(async (contactData) => {
        setLoading(true);
        setError(null);
        setSuccessMessage('');
        try {
            const newContact = await createContactApi(contactData);
            setContacts(prev => [...prev, newContact]);
            setSuccessMessage('Contact submitted successfully!');
            return true;
        } catch (err) {
            setError(err.message || 'Failed to create contact');
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    const removeContact = useCallback(async (id) => {
        try {
            await deleteContactApi(id);
            setContacts(prev => prev.filter(contact => contact._id !== id));
            return true;
        } catch (err) {
            setError(err.message || 'Failed to delete contact');
            return false;
        }
    }, []);

    const clearMessages = useCallback(() => {
        setError(null);
        setSuccessMessage('');
    }, []);

    return {
        contacts,
        loading,
        error,
        successMessage,
        getAllContacts,
        addNewContact,
        removeContact,
        clearMessages,
        sortConfig,
        handleSort
    };
};
