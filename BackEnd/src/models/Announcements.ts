import mongoose, { Schema, Document, Types } from "mongoose";
import { ICourse, ICreator } from "./Types";

export interface IAnnouncement extends Document {
  creator: ICreator;
  course: ICourse;
  content: string;
  createdAt: Date;
}

const AnnouncementSchema = new Schema<IAnnouncement>({
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  creator: {
    name: { type: String, required: true },
    imageURL: { type: String },
    id: { type: Schema.Types.ObjectId, required: true },
  },
  course: {
    name: { type: String, required: true },
    code: { type: String, required: true },
    id: { type: Schema.Types.ObjectId, required: true, unique: true },
  },
});

export default mongoose.model<IAnnouncement>(
  "Announcement",
  AnnouncementSchema
);
