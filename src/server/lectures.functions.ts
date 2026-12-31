import { createServerFn } from "@tanstack/react-start";
import { desc, eq } from "drizzle-orm";
import z from "zod";
import { lectures } from "#/db/schema";
import { lectureInputSchema } from "#/lib/lecture-schema";
import { db } from "../db/index";

// Fetch a list of records
export const getLectures = createServerFn({ method: "GET" }).handler(
	async () => {
		return await db.select().from(lectures).orderBy(desc(lectures.createdAt));
	},
);

export const getLectureById = createServerFn({ method: "GET" })
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data }) => {
		const [lecture] = await db
			.select()
			.from(lectures)
			.where(eq(lectures.id, data.id))
			.limit(1);

		return lecture ?? null;
	});

export const createLecture = createServerFn({ method: "POST" })
	.validator(lectureInputSchema)
	.handler(async ({ data }) => {
		const [lecture] = await db.insert(lectures).values(data).returning();
		return lecture;
	});
