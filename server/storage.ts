import { type User, type InsertUser, type Contact, type InsertContact, type Review, type Appointment, type InsertAppointment, users, contacts, reviews, appointments } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, and, gte, lte, lt } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  updateContactResponded(id: string, responded: boolean): Promise<Contact | undefined>;
  
  createReviewToken(email: string, token: string, appointmentId?: string): Promise<Review>;
  getReviewByAppointmentId(appointmentId: string): Promise<Review | undefined>;
  getReviewByToken(token: string): Promise<Review | undefined>;
  submitReview(token: string, name: string, email: string, review: string, rating: number): Promise<Review>;
  getApprovedReviews(): Promise<Review[]>;
  getAllReviews(): Promise<Review[]>;
  approveReview(id: string, approved: boolean): Promise<Review | undefined>;
  
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  getTodayAppointmentsWithoutReviewEmail(): Promise<Appointment[]>;
  markReviewEmailSent(id: string): Promise<Appointment | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const [contact] = await db
      .insert(contacts)
      .values(insertContact)
      .returning();
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return await db.select().from(contacts);
  }

  async updateContactResponded(id: string, responded: boolean): Promise<Contact | undefined> {
    const [contact] = await db
      .update(contacts)
      .set({ responded })
      .where(eq(contacts.id, id))
      .returning();
    return contact || undefined;
  }

  async createReviewToken(email: string, token: string, appointmentId?: string): Promise<Review> {
    const [review] = await db
      .insert(reviews)
      .values({ 
        email,
        token,
        appointmentId,
        tokenUsed: false,
        approved: false
      })
      .returning();
    return review;
  }

  async getReviewByAppointmentId(appointmentId: string): Promise<Review | undefined> {
    const [review] = await db
      .select()
      .from(reviews)
      .where(eq(reviews.appointmentId, appointmentId));
    return review || undefined;
  }

  async getReviewByToken(token: string): Promise<Review | undefined> {
    const [review] = await db
      .select()
      .from(reviews)
      .where(eq(reviews.token, token));
    return review || undefined;
  }

  async submitReview(token: string, name: string, email: string, review: string, rating: number): Promise<Review> {
    const [updatedReview] = await db
      .update(reviews)
      .set({ 
        name,
        email,
        review,
        rating,
        tokenUsed: true
      })
      .where(eq(reviews.token, token))
      .returning();
    return updatedReview;
  }

  async getApprovedReviews(): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.approved, true));
  }

  async getAllReviews(): Promise<Review[]> {
    return await db.select().from(reviews);
  }

  async approveReview(id: string, approved: boolean): Promise<Review | undefined> {
    const [review] = await db
      .update(reviews)
      .set({ approved })
      .where(eq(reviews.id, id))
      .returning();
    return review || undefined;
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const [appointment] = await db
      .insert(appointments)
      .values(insertAppointment)
      .returning();
    return appointment;
  }

  async getTodayAppointmentsWithoutReviewEmail(): Promise<Appointment[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const now = new Date();
    
    // Filter at SQL level: appointments scheduled today, already ended, and no email sent
    const appointmentsList = await db
      .select()
      .from(appointments)
      .where(
        and(
          eq(appointments.reviewEmailSent, false),
          gte(appointments.scheduledAt, today),
          lt(appointments.scheduledAt, tomorrow),
          lt(appointments.scheduledAt, now)
        )
      );
    
    return appointmentsList;
  }

  async markReviewEmailSent(id: string): Promise<Appointment | undefined> {
    const [appointment] = await db
      .update(appointments)
      .set({ reviewEmailSent: true })
      .where(eq(appointments.id, id))
      .returning();
    return appointment || undefined;
  }
}

export const storage = new DatabaseStorage();
