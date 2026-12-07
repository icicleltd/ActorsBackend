
import mongoose from "mongoose";
import { AppError } from "./middleware/error";

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  const DATABASE_URL = process.env.DATABASE_URL;

  if (!DATABASE_URL) {
    throw new Error("DATABASE_URL environment variable is missing");
  }

  try {
    await mongoose.connect(DATABASE_URL, {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw new AppError(500, "MongoDB connection error");
  }
};
