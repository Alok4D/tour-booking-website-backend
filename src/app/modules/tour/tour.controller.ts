import { Request, Response } from "express";

import { TourService } from "./tour.service";
import catchAsync from "../../utlis/catchAsync";
import sendResponse from "../../utlis/sendResponse";

// Create Tour (Admin)
const createTour = catchAsync(async (req: Request, res: Response) => {
  const tour = await TourService.createTour(req.body);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Tour created successfully",
    data: tour,
  });
});

// Get all tours (Public)
const getAllTours = catchAsync(async (req: Request, res: Response) => {
  const tours = await TourService.getAllTours();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Tours fetched successfully",
    data: tours,
  });
});

// Get tour by ID (Public)
const getTourById = catchAsync(async (req: Request, res: Response) => {
  const tour = await TourService.getTourById(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Tour fetched successfully",
    data: tour,
  });
});

// Update tour (Admin)
const updateTour = catchAsync(async (req: Request, res: Response) => {

  const tour = await TourService.updateTour(req.params.id, req.body);
  console.log(tour)
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Tour updated successfully",
    data: tour,
  });
});

// Delete tour (Admin)
const deleteTour = catchAsync(async (req: Request, res: Response) => {
  const tour = await TourService.deleteTour(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Tour deleted successfully",
    data: tour,
  });
});

export const TourController = {
  createTour,
  getAllTours,
  getTourById,
  updateTour,
  deleteTour,
};
