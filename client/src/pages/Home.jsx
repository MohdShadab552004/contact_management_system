import ContactPage from './ContactPage';

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-10 text-center">
                    <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight">
                        Contact Manager
                    </h1>
                    <p className="mt-2 text-lg text-gray-600">
                        A simple MERN stack application
                    </p>
                </header>

                <ContactPage />
            </div>
        </div>
    );
};

export default Home;
