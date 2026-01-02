import { useState } from 'react';
import ContactForm from "../components/contact/ContactForm";
import ContactList from "../components/contact/ContactList";

const ContactPage = () => {
    const [refreshKey, setRefreshKey] = useState(0);
    const handleContactAdded = () => {
        setRefreshKey((prev) => prev + 1);
    };
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <ContactForm onContactAdded={handleContactAdded} />
            </div>
            <div className="lg:col-span-2">
                <ContactList refreshKey={refreshKey} />
            </div>
        </div>
    );
};

export default ContactPage;
