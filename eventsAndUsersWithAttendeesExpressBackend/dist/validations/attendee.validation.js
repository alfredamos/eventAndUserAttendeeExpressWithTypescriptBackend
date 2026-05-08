import { z } from "zod";
export const attendeeSchema = z.object({
    eventId: z.string().min(3, { message: "EventId must be provided" }),
    userId: z.string().min(3, { message: "UserId must be provided" }),
});
//# sourceMappingURL=attendee.validation.js.map