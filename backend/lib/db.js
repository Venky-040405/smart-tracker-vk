import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MongoDB);
        console.log('MongoDB connected successfully');
    }
    catch (err) {
        console.error('Error connecting to MongoDB:', err);
    }
}

export default connectDB;
