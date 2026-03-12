import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/tasklist";

export async function connect() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to Mongo");
    }catch (error) {
        console.log("Error connecting to Mongo:", error);
        throw error;
    }
}