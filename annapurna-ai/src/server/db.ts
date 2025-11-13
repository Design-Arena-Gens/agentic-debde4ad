import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.warn(
    "MONGODB_URI is not set. API routes requiring database access will fail until this is configured.",
  );
}

let cached = (global as typeof globalThis & { mongoose?: typeof mongoose }).mongoose;

export async function connectToDatabase() {
  if (!MONGODB_URI) {
    throw new Error("Database connection string is not configured.");
  }

  if (cached) {
    return cached;
  }

  try {
    cached = await mongoose.connect(MONGODB_URI);
    return cached;
  } catch (error) {
    cached = undefined;
    throw error;
  }
}
