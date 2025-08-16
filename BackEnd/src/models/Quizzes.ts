import mongoose, { Document, Schema, Types } from "mongoose";
import { ICourse, IQuestion } from "./Types";

export interface IQuiz extends Document {
  title: string;
  course: ICourse;
  dueDate: Date;
  questions: IQuestion[];
  createdAt: Date;
}

const QuizSchema = new Schema<IQuiz>({
  title: { type: String, required: true },
  course: {
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    id: { type: Schema.Types.ObjectId, required: true },
  },
  dueDate: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now },
  questions: [
    {
      question: { type: String, required: true },
      options: { type: [String], required: true },
      correctAnswer: { type: String, required: true },
    },
  ],
});

export default mongoose.model<IQuiz>("Quiz", QuizSchema);
