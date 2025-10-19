import { Request, Response } from "express";
import catchAsync from "../../utlis/catchAsync";
import { DestinationService } from "./destination.service";
import sendResponse from "../../utlis/sendResponse";



// Create
const createDestination = catchAsync(async (req: Request, res: Response) => {
  const destination = await DestinationService.createDestination(req.body);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Destination created successfully",
    data: destination,
  });
});

// Get All
const getAllDestinations = catchAsync(async (req: Request, res: Response) => {
  const destinations = await DestinationService.getAllDestinations();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Destinations fetched successfully",
    data: destinations,
  });
});

// Get by ID
const getDestinationById = catchAsync(async (req: Request, res: Response) => {
  const destination = await DestinationService.getDestinationById(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Destination fetched successfully",
    data: destination,
  });
});

// Update
const updateDestination = catchAsync(async (req: Request, res: Response) => {
  const destination = await DestinationService.updateDestination(req.params.id, req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Destination updated successfully",
    data: destination,
  });
});

// Delete
const deleteDestination = catchAsync(async (req: Request, res: Response) => {
  const destination = await DestinationService.deleteDestination(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Destination deleted successfully",
    data: destination,
  });
});

export const DestinationController = {
  createDestination,
  getAllDestinations,
  getDestinationById,
  updateDestination,
  deleteDestination,
};
