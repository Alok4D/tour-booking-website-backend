import { Activity } from "./activity.model";
import { IActivity } from "./activity.interface";

const createActivity = async (payload: IActivity) => {
  const activity = await Activity.create(payload);
  return activity;
};

const getAllActivities = async () => {
  const activities = await Activity.find({});
  const total = await Activity.countDocuments();
  return { data: activities, meta: { total } };
};

const getActivityById = async (id: string) => {
  const activity = await Activity.findById(id);
  return activity;
};

const updateActivity = async (id: string, payload: Partial<IActivity>) => {
  const activity = await Activity.findByIdAndUpdate(id, payload, { new: true });
  return activity;
};

const deleteActivity = async (id: string) => {
  const activity = await Activity.findByIdAndDelete(id);
  return activity;
};

export const ActivityService = {
  createActivity,
  getAllActivities,
  getActivityById,
  updateActivity,
  deleteActivity,
};
