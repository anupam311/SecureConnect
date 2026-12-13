import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongodb has connected successfully.....");
    } catch (error) {
        console.log("failed to connect to database.....", error.message);
        process.exit(1);
    }
};

export default connectDB;