import { useForm } from 'react-hook-form';
import { useContact } from '../../hooks/useContact';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { countryCodes } from '../../data/countrycode';

const ContactForm = ({ onContactAdded }) => {
    const { addNewContact, loading, error: globalError, successMessage, clearMessages } = useContact();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            countryCode: '+91'
        }
    });

    const onSubmit = async (data) => {
        // Clear global messages if any
        if (globalError || successMessage) {
            clearMessages();
        }

        const payload = {
            ...data
        };
        // Ensure countryCode is sent (it's in data), phone is just the number
        // No need to combine them anymore

        const success = await addNewContact(payload);
        if (success) {
            reset();
            if (onContactAdded) onContactAdded();
        }
    };

    return (
        <div className="bg-white shadow-md rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Add Contact</h2>

            {successMessage && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4">
                    {successMessage}
                </div>
            )}

            {globalError && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
                    {globalError}
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                    label="Name *"
                    id="name"
                    error={errors.name?.message}
                    placeholder="John Doe"
                    {...register('name', { required: 'Name is required' })}
                />

                <Input
                    label="Email *"
                    id="email"
                    type="email"
                    error={errors.email?.message}
                    placeholder="john@example.com"
                    {...register('email', {
                        required: 'Email is required',
                        pattern: {
                            value: /\S+@\S+\.\S+/,
                            message: 'Email is invalid'
                        }
                    })}
                />

                <div className="flex gap-2">
                    <div className="w-1/3">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="countryCode">
                            Code
                        </label>
                        <select
                            id="countryCode"
                            className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-white h-[42px]"
                            {...register('countryCode')}
                        >
                            {countryCodes.map((country) => (
                                <option key={country.iso} value={country.code}>
                                    {country.code} ({country.iso})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="w-2/3">
                        <Input
                            label="Phone *"
                            id="phone"
                            type="tel"
                            error={errors.phone?.message}
                            placeholder="1234567890"
                            {...register('phone', {
                                required: 'Phone is required',
                                pattern: {
                                    value: /^[0-9]+$/,
                                    message: 'Digits only'
                                }
                            })}
                            onInput={(e) => {
                                e.target.value = e.target.value.replace(/[^0-9]/g, '');
                            }}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="message">
                        Message
                    </label>
                    <textarea
                        id="message"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
                        placeholder="Optional message..."
                        {...register('message')}
                    />
                </div>

                <Button
                    type="submit"
                    disabled={loading}
                    className="w-full"
                >
                    {loading ? 'Submitting...' : 'Add Contact'}
                </Button>
            </form>
        </div>
    );
};

export default ContactForm;
