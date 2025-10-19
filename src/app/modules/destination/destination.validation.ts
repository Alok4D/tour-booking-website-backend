import { z } from "zod";

export const DestinationZodValidation = z.object({

    name: z.string().nonempty("Destination name is required"),
    description: z.string().nonempty("Description is required"),
    image: z.string().url("Image must be a valid URL").or(z.literal("")),
    location: z.string().nonempty("Location is required"),

});
