const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchContacts = async (sortBy = 'createdAt', order = 'desc', signal) => {
    // If signal is passed as first or second argument (backward compatibility), handle it
    if (sortBy instanceof AbortSignal) {
        signal = sortBy;
        sortBy = 'createdAt';
        order = 'desc';
    }

    const url = new URL(`${API_URL}/contacts`);
    url.searchParams.append('sortBy', sortBy);
    url.searchParams.append('order', order);

    const response = await fetch(url.toString(), { signal });
    if (!response.ok) {
        throw new Error('Failed to fetch contacts');
    }
    return response.json();
};

export const createContact = async (contactData, signal) => {
    const response = await fetch(`${API_URL}/contacts`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
        signal
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Failed to create contact');
    }
    return data;
};

export const deleteContact = async (id, signal) => {
    const response = await fetch(`${API_URL}/contacts/${id}`, {
        method: 'DELETE',
        signal
    });

    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete contact');
    }
    return response.json();
};
