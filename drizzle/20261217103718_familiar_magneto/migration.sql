ALTER TABLE "listings" ALTER COLUMN "price" SET DATA TYPE varchar(255) USING "price"::varchar(255);--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "price" DROP DEFAULT;