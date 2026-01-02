import mongoose from 'mongoose';
import { MONGO_URI } from './env.js';

const connectDB = async () => {
    try {
        if (!MONGO_URI) {
            throw new Error('MONGO_URI is undefined. Check your .env file or env.js config.');
        }
        const conn = await mongoose.connect(MONGO_URI);
        console.log("MongoDB Connected:", conn.connection.host);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;