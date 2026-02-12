import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

async function dbConnect() {
  if (mongoose.connection.readyState >= 1) {
    console.log("Using existing connection ✅");
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("New MongoDB connection established 🚀"); // Add this!
    console.log("Connected to database:", mongoose.connection.name); // Shows the DB name
  } catch (error) {
    console.error("MongoDB connection error ❌", error);
  }
}

export default dbConnect;