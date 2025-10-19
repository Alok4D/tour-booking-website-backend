import { Types } from "mongoose";


export interface IDestination {
  _id?: Types.ObjectId;
  name: string;
  description: string;
  image?: string;
  location: string;
  createdAt?: Date;
}
