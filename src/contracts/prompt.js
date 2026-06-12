import z from "zod";

export const promptRequestBody = z.object({
    prompt: z.string()
});

export const promptResponseBody = z.object({
    result: z.string()
});
