import { z } from "zod";

export const TourZodValidation = z.object({
 
    title: z.string().nonempty("Title is required"),
    description: z.string().nonempty("Description is required"),
    price: z.number().positive("Price must be positive"),
    duration: z.string().nonempty("Duration is required"),
    destination: z.string().nonempty("Destination ID is required"),
    activities: z.array(z.string()).optional(),
    startDate: z.string().nonempty("Start date required"),
    endDate: z.string().nonempty("End date required"),
    image: z.string().url("Invalid image URL").optional(),
 
});
