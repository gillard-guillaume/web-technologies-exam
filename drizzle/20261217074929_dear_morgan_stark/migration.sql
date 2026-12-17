CREATE TABLE "listings" (
	"id" serial PRIMARY KEY,
	"title" varchar(255) NOT NULL,
	"description" text,
	"price" integer,
	"creation_date" timestamp DEFAULT now() NOT NULL
);
