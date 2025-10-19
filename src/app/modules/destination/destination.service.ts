import { Destination } from "./destination.model";
import { IDestination } from "./destination.interface";
import { Types } from "mongoose";

const createDestination = async (payload: IDestination) => {
  const destination = await Destination.create(payload);
  return destination;
};

const getAllDestinations = async () => {
  const destinations = await Destination.find({});
  const total = await Destination.countDocuments();
  return {
    data: destinations,
    meta: { total },
  };
};

const getDestinationById = async (id: string) => {
  const destination = await Destination.findById(id);
  return destination;
};

const updateDestination = async (id: string, payload: Partial<IDestination>) => {
  const destination = await Destination.findByIdAndUpdate(id, payload, { new: true });
  return destination;
};

const deleteDestination = async (id: string) => {
  const destination = await Destination.findByIdAndDelete(id);
  return destination;
};

export const DestinationService = {
  createDestination,
  getAllDestinations,
  getDestinationById,
  updateDestination,
  deleteDestination,
};
