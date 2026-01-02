import { z } from 'zod';

const contactSchema = z.object({
    name: z.string().min(1, 'Name is required').trim(),
    email: z.string().email('Invalid email address').trim().toLowerCase(),
    countryCode: z.string().default('+91'),
    phone: z.string().min(1, 'Phone number is required').trim(),
    message: z.string().optional()
});

export const validateContact = (req, res, next) => {
    try {
        req.body = contactSchema.parse(req.body);
        next();
    } catch (err) {
        if (err instanceof z.ZodError) {
            const errorMessages = err.errors.map(e => e.message).join(', ');
            return res.status(400).json({ error: errorMessages });
        }
        res.status(500).json({ error: 'Validation Error' });
    }
};

