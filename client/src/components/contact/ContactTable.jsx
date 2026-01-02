import ContactRow from './ContactRow';
import ContactTableHeader from './ContactTableHeader';

const ContactTable = ({ contacts, sortConfig, onSort, onDelete }) => {
    return (
        <div className="overflow-x-auto">
            <table className="min-w-full leading-normal">
                <ContactTableHeader sortConfig={sortConfig} onSort={onSort} />
                <tbody>
                    {contacts.map((contact) => (
                        <ContactRow key={contact._id} contact={contact} onDelete={onDelete} />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ContactTable;
