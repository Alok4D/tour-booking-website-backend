import { Types } from "mongoose";

export interface ITour {
  _id?: Types.ObjectId;
  title: string;
  description: string;
  price: number;
  duration: string;
  destination: Types.ObjectId; // Reference to Destination
  activities: Types.ObjectId[]; // Reference to Activities
  startDate: Date;
  endDate: Date;
  image?: string;
  createdAt?: Date;
}
