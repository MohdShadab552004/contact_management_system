import Button from '../ui/Button';

const ContactRow = ({ contact, onDelete }) => {
    return (
        <tr>
            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <p className="text-gray-900 whitespace-no-wrap font-medium">{contact.name}</p>
            </td>
            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <p className="text-gray-900 whitespace-no-wrap">{contact.email}</p>
            </td>
            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <p className="text-gray-900 whitespace-no-wrap">{contact.countryCode} {contact.phone}</p>
            </td>
            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <p className="text-gray-900 whitespace-no-wrap max-w-xs truncate">{contact.message || '-'}</p>
            </td>
            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-right">
                <Button variant="danger" onClick={() => onDelete(contact._id)} className="text-xs py-1 px-2">
                    Delete
                </Button>
            </td>
        </tr>
    );
};

export default ContactRow;
