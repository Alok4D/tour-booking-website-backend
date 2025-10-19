import { Request, Response } from "express";

import { ActivityService } from "./activity.service";
import catchAsync from "../../utlis/catchAsync";
import sendResponse from "../../utlis/sendResponse";

// Create
const createActivity = catchAsync(async (req: Request, res: Response) => {
  const activity = await ActivityService.createActivity(req.body);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Activity created successfully",
    data: activity,
  });
});

// Get All
const getAllActivities = catchAsync(async (req: Request, res: Response) => {
  const activities = await ActivityService.getAllActivities();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Activities fetched successfully",
    data: activities,
  });
});

// Get by ID
const getActivityById = catchAsync(async (req: Request, res: Response) => {
  const activity = await ActivityService.getActivityById(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Activity fetched successfully",
    data: activity,
  });
});

// Update
const updateActivity = catchAsync(async (req: Request, res: Response) => {
  const activity = await ActivityService.updateActivity(req.params.id, req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Activity updated successfully",
    data: activity,
  });
});

// Delete
const deleteActivity = catchAsync(async (req: Request, res: Response) => {
  const activity = await ActivityService.deleteActivity(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Activity deleted successfully",
    data: activity,
  });
});

export const ActivityController = {
  createActivity,
  getAllActivities,
  getActivityById,
  updateActivity,
  deleteActivity,
};
