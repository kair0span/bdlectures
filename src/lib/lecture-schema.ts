import z from "zod";

export const lectureInputSchema = z.object({
	title: z
		.string()
		.trim()
		.min(3, "Der Titel muss mindestens 3 Zeichen lang sein."),
	category: z.string().trim().min(2, "Bitte gib eine Kategorie an."),
	date: z.string().trim().min(2, "Bitte gib ein Datum an."),
	location: z.string().trim().min(2, "Bitte gib einen Ort an."),
	translator: z.string().trim().min(2, "Bitte gib den Übersetzer an."),
	content: z
		.string()
		.trim()
		.min(10, "Der Vortragstext muss mindestens 10 Zeichen lang sein."),
});

export type LectureInput = z.infer<typeof lectureInputSchema>;
