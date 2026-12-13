import { z } from "zod";
import { EVENT_STATUSES } from "../models/Event";

export const eventQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(200).default(20),
  status: z.union([z.enum(EVENT_STATUSES), z.literal("all")]).optional(),
  search: z.string().trim().optional(),
});

const dateField = z.coerce.date();

const departmentalSchema = z.object({
  eventCategory: z.literal("departmental"),
  title: z.string().trim().min(1, "title is required."),
  type: z.string().trim().min(1, "type is required."),
  startDate: dateField,
  endDate: dateField,
  description: z.string().trim().optional(),
  venue: z.string().trim().optional(),
  coverImage: z.string().url().optional(),
  status: z.enum(EVENT_STATUSES).default("upcoming"),
  sponsor: z.string().trim().optional(),
  coordinator: z.string().trim().optional(),
});

const extramuralSchema = z.object({
  eventCategory: z.literal("extramural"),
  title: z.string().trim().min(1, "title is required."),
  type: z.string().trim().min(1, "type is required."),
  startDate: dateField,
  endDate: dateField,
  description: z.string().trim().optional(),
  venue: z.string().trim().optional(),
  coverImage: z.string().url().optional(),
  status: z.enum(EVENT_STATUSES).default("upcoming"),
  organizer: z.string().trim().optional(),
  participants: z.array(z.string().trim()).default([]),
  achievement: z.string().trim().optional(),
});

export const createEventSchema = z.discriminatedUnion("eventCategory", [
  departmentalSchema,
  extramuralSchema,
]);

export const updateEventSchema = z
  .object({
    title: z.string().trim().min(1).optional(),
    type: z.string().trim().min(1).optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    description: z.string().trim().nullable().optional(),
    venue: z.string().trim().nullable().optional(),
    coverImage: z.string().url().nullable().optional(),
    status: z.enum(EVENT_STATUSES).optional(),
    sponsor: z.string().trim().nullable().optional(),
    coordinator: z.string().trim().nullable().optional(),
    organizer: z.string().trim().nullable().optional(),
    participants: z.array(z.string().trim()).optional(),
    achievement: z.string().trim().nullable().optional(),
  })
  .strict();

export type EventQueryInput = z.infer<typeof eventQuerySchema>;
export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
