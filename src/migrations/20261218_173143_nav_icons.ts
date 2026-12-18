import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_navigation_header_columns_links_icon" AS ENUM('hard-drive', 'raid', 'ssd', 'flash-drive', 'sd-card', 'info', 'users', 'factory', 'star', 'phone', 'process', 'help', 'settings', 'cost', 'blog', 'case-study', 'partner', 'timer');
  CREATE TYPE "public"."enum_navigation_header_promo_icon" AS ENUM('hard-drive', 'raid', 'ssd', 'flash-drive', 'sd-card', 'info', 'users', 'factory', 'star', 'phone', 'process', 'help', 'settings', 'cost', 'blog', 'case-study', 'partner', 'timer');
  CREATE TYPE "public"."enum_navigation_header_promo_theme" AS ENUM('slate', 'charcoal');
  ALTER TABLE "navigation_header_columns_links" ADD COLUMN "icon" "enum_navigation_header_columns_links_icon";
  ALTER TABLE "navigation_header_columns" ADD COLUMN "stack" boolean;
  ALTER TABLE "navigation_header" ADD COLUMN "promo_icon" "enum_navigation_header_promo_icon";
  ALTER TABLE "navigation_header" ADD COLUMN "promo_theme" "enum_navigation_header_promo_theme" DEFAULT 'slate';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "navigation_header_columns_links" DROP COLUMN "icon";
  ALTER TABLE "navigation_header_columns" DROP COLUMN "stack";
  ALTER TABLE "navigation_header" DROP COLUMN "promo_icon";
  ALTER TABLE "navigation_header" DROP COLUMN "promo_theme";
  DROP TYPE "public"."enum_navigation_header_columns_links_icon";
  DROP TYPE "public"."enum_navigation_header_promo_icon";
  DROP TYPE "public"."enum_navigation_header_promo_theme";`)
}
