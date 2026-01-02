import express from 'express';
import { createContact, getAllContacts, deleteContact } from '../controllers/contact.controller.js';
import { validateContact } from '../validators/contact.validator.js';

const router = express.Router();

// @route   POST /api/contacts
// @desc    Create a new contact
// @access  Public
router.post('/', validateContact, createContact);

// @route   GET /api/contacts
// @desc    Get all contacts
// @access  Public
router.get('/', getAllContacts);

// @route   DELETE /api/contacts/:id
// @desc    Delete a contact
// @access  Public
router.delete('/:id', deleteContact);

export default router;


