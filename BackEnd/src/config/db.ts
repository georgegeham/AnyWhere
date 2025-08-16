import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_CONNECTION as string);
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("MongoDB connection failed ", err);
    process.exit(1);
  }
};
