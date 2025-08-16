import mongoose, { Schema, Types } from "mongoose";
import { IUser } from "./Types";

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  imageURL: { type: String },
});

export default mongoose.model<IUser>("User", userSchema);
