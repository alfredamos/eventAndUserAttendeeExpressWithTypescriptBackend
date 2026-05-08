import { z } from "zod";
export const eventSchema = z.object({
    name: z.string().min(3, { message: "name must be provided" }),
    description: z.string().min(3, { message: "description must be provided" }),
    location: z.string().min(3, { message: "location must be provided" }),
});
//# sourceMappingURL=event.validation.js.map