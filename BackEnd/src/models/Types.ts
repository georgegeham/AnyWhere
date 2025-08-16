import { Types } from "mongoose";
export interface ICourse {
  name: string;
  code: string;
  id: Types.ObjectId;
}
export interface IQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}
export interface ICreator {
  name: string;
  imageURL?: string;
  id: Types.ObjectId;
}

export interface IUser {
  name: string;
  email: string;
  password: string;
  imageURL?: string;
}
