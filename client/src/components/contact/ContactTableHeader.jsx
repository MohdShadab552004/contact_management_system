const ContactTableHeader = ({ sortConfig, onSort }) => {
    const SortIcon = ({ column }) => {
        if (sortConfig.key !== column) return <span className="ml-1 text-gray-400">↕</span>;
        return <span className="ml-1 text-black">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>;
    };

    return (
        <thead>
            <tr>
                <th
                    className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-200"
                    onClick={() => onSort('name')}
                >
                    Name <SortIcon column="name" />
                </th>
                <th
                    className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-200"
                    onClick={() => onSort('email')}
                >
                    Email <SortIcon column="email" />
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Phone
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Message
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100"></th>
            </tr>
        </thead>
    );
};

export default ContactTableHeader;
