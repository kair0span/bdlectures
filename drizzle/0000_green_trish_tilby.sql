CREATE TABLE "lectures" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"location" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"content" text NOT NULL,
	"category" text NOT NULL,
	"date" text NOT NULL,
	"translator" text NOT NULL
);
