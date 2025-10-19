import { Types } from "mongoose";

export enum BookingStatus {
  PENDING = "Pending",
  CONFIRMED = "Confirmed",
  CANCELLED = "Cancelled",
}

export interface IBooking {
  _id?: Types.ObjectId;
  user: Types.ObjectId; // Reference to User
  tour: Types.ObjectId; // Reference to Tour
  nidNumber: string;
  bookingDate: Date;
  status?: BookingStatus;
  createdAt?: Date;
}
