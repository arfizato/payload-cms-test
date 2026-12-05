import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TYPE "public"."enum_articles_sections_layout" AS ENUM ('grid', 'carousel', 'important');
    CREATE TYPE "public"."enum__articles_v_version_sections_layout" AS ENUM ('grid', 'carousel', 'important');
    ALTER TABLE "articles_sections" ADD COLUMN "layout" "enum_articles_sections_layout" DEFAULT 'grid';
    ALTER TABLE "_articles_v_version_sections" ADD COLUMN "layout" "enum__articles_v_version_sections_layout" DEFAULT 'grid';
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "articles_sections" DROP COLUMN "layout";
    ALTER TABLE "_articles_v_version_sections" DROP COLUMN "layout";
    DROP TYPE "public"."enum_articles_sections_layout";
    DROP TYPE "public"."enum__articles_v_version_sections_layout";
  `)
}
