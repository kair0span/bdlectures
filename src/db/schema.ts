import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const lectures = pgTable("lectures", {
	id: serial().primaryKey(),
	title: text().notNull(),
	location: text().notNull(),
	createdAt: timestamp("created_at").defaultNow(),
	content: text("content").notNull(),
	category: text().notNull(),
	date: text().notNull(),
	translator: text().notNull(),
});

export type Lectures = typeof lectures.$inferSelect;
