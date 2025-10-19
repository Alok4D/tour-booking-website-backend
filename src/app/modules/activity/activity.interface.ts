import { Types } from "mongoose";

export interface IActivity {
  _id?: Types.ObjectId;
  name: string;
  description: string;
  image?: string;
  createdAt?: Date;
}
