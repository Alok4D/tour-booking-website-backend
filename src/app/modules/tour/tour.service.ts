import { Tour } from "./tour.model";
import { ITour } from "./tour.interface";

const createTour = async (payload: ITour) => {
  const tour = await Tour.create(payload);
  return tour;
};

const getAllTours = async () => {
  const tours = await Tour.find({})
    .populate("destination")
    .populate("activities");
  const total = await Tour.countDocuments();
  return { data: tours, meta: { total } };
};

const getTourById = async (id: string) => {
  const tour = await Tour.findById(id)
    .populate("destination")
    .populate("activities");
  return tour;
};

const updateTour = async (id: string, payload: Partial<ITour>) => {
    console.log(id)
  const tour = await Tour.findByIdAndUpdate(id, payload, { new: true })
    .populate("destination")
    .populate("activities");
  return tour;
};

const deleteTour = async (id: string) => {
  const tour = await Tour.findByIdAndDelete(id);
  return tour;
};

export const TourService = {
  createTour,
  getAllTours,
  getTourById,
  updateTour,
  deleteTour,
};
