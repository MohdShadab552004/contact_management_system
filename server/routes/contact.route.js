import express from 'express';
import { createContact, getAllContacts, deleteContact } from '../controllers/contact.controller.js';
import { validateContact } from '../validators/contact.validator.js';

const router = express.Router();


router.post('/', validateContact, createContact);
router.get('/', getAllContacts);
router.delete('/:id', deleteContact);

export default router;


