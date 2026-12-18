import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_navigation_header_promo_cta_type" AS ENUM('link', 'phone');
  CREATE TABLE "navigation_header_promo_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "navigation_header_promo_bullets_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  ALTER TABLE "navigation_header_columns" ADD COLUMN "footer_link_href" varchar;
  ALTER TABLE "navigation_header_columns_locales" ADD COLUMN "footer_link_label" varchar;
  ALTER TABLE "navigation_header" ADD COLUMN "promo_cta_type" "enum_navigation_header_promo_cta_type" DEFAULT 'link';
  ALTER TABLE "navigation_header" ADD COLUMN "promo_cta_href" varchar;
  ALTER TABLE "navigation_header_locales" ADD COLUMN "promo_heading" varchar;
  ALTER TABLE "navigation_header_locales" ADD COLUMN "promo_text" varchar;
  ALTER TABLE "navigation_header_locales" ADD COLUMN "promo_cta_label" varchar;
  ALTER TABLE "navigation_locales" ADD COLUMN "footer_cta_heading" varchar;
  ALTER TABLE "navigation_header_promo_bullets" ADD CONSTRAINT "navigation_header_promo_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header_promo_bullets_locales" ADD CONSTRAINT "navigation_header_promo_bullets_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_header_promo_bullets"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "navigation_header_promo_bullets_order_idx" ON "navigation_header_promo_bullets" USING btree ("_order");
  CREATE INDEX "navigation_header_promo_bullets_parent_id_idx" ON "navigation_header_promo_bullets" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_header_promo_bullets_locales_locale_parent_id_uni" ON "navigation_header_promo_bullets_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_header_promo_bullets_locales_parent_id_idx" ON "navigation_header_promo_bullets_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "navigation_header_promo_bullets" CASCADE;
  DROP TABLE "navigation_header_promo_bullets_locales" CASCADE;
  ALTER TABLE "navigation_header_columns" DROP COLUMN "footer_link_href";
  ALTER TABLE "navigation_header_columns_locales" DROP COLUMN "footer_link_label";
  ALTER TABLE "navigation_header" DROP COLUMN "promo_cta_type";
  ALTER TABLE "navigation_header" DROP COLUMN "promo_cta_href";
  ALTER TABLE "navigation_header_locales" DROP COLUMN "promo_heading";
  ALTER TABLE "navigation_header_locales" DROP COLUMN "promo_text";
  ALTER TABLE "navigation_header_locales" DROP COLUMN "promo_cta_label";
  ALTER TABLE "navigation_locales" DROP COLUMN "footer_cta_heading";
  DROP TYPE "public"."enum_navigation_header_promo_cta_type";`)
}
