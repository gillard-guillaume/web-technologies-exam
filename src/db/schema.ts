/**
 * Database Schema
 * Defines the structure of the database tables.
 */
import {
  pgTable,
  varchar,
  text,
  timestamp,
  serial,
  integer,
} from "drizzle-orm/pg-core";

// !!! Generate a new migration with `npx drizzle-kit generate` after every schema change.
export const listingsTable = pgTable("listings", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  price: varchar("price", { length: 255 }).notNull(),
  creationDate: timestamp("creation_date").defaultNow().notNull(),
});
