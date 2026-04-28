import mongoose from "mongoose";

let isConnected = false;

const connectDb = async () => {
    if (isConnected) return; // ← prevent duplicate connections

    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        isConnected = true;
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}

export default connectDb;