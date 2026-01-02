import Contact from '../models/Contact.js';

export const createContact = async (req, res, next) => {
    try {
        const newContact = new Contact(req.body);
        const savedContact = await newContact.save();
        res.status(201).json(savedContact);
    } catch (err) {
        next(err);
    }
};

export const getAllContacts = async (req, res, next) => {
    try {
        const { sortBy = 'createdAt', order = 'desc' } = req.query;
        const sortOrder = order === 'asc' ? 1 : -1;
        const validSortFields = ['name', 'email', 'createdAt'];
        const sortField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';

        const contacts = await Contact.find().sort({ [sortField]: sortOrder });
        res.json(contacts);
    } catch (err) {
        next(err);
    }
};

export const deleteContact = async (req, res, next) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) {
            return res.status(404).json({ error: 'Contact not found' });
        }
        res.json({ message: 'Contact deleted successfully' });
    } catch (err) {
        next(err);
    }
};
