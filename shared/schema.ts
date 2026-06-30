import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  responded: boolean("responded").default(false),
});

export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  token: text("token").notNull().unique(),
  appointmentId: varchar("appointment_id"),
  name: text("name"),
  email: text("email"),
  review: text("review"),
  rating: integer("rating"),
  createdAt: timestamp("created_at").defaultNow(),
  approved: boolean("approved").default(false),
  tokenUsed: boolean("token_used").default(false),
});

export const appointments = pgTable("appointments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  name: text("name").notNull(),
  scheduledAt: timestamp("scheduled_at").notNull(),
  reviewEmailSent: boolean("review_email_sent").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertContactSchema = createInsertSchema(contacts).pick({
  name: true,
  email: true,
  message: true,
}).extend({
  email: z.string().email("Email inválido"),
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

export const createReviewTokenSchema = z.object({
  email: z.string().email("Email inválido"),
  clientName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
});

export const submitReviewSchema = z.object({
  token: z.string().min(1, "Token requerido"),
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  review: z.string().min(20, "La reseña debe tener al menos 20 caracteres"),
  rating: z.number().min(1, "La calificación mínima es 1").max(5, "La calificación máxima es 5"),
});

export const insertAppointmentSchema = createInsertSchema(appointments).pick({
  email: true,
  name: true,
  scheduledAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contacts.$inferSelect;
export type CreateReviewToken = z.infer<typeof createReviewTokenSchema>;
export type SubmitReview = z.infer<typeof submitReviewSchema>;
export type Review = typeof reviews.$inferSelect;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type Appointment = typeof appointments.$inferSelect;
