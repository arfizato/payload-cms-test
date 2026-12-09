import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

const oldServiceDescription =
  'Systèmes démontables, vitrés ou pleins, testés acoustiquement. Distributeur exclusif ABCD International en Tunisie depuis 2008.'
const signageDescription =
  'Enseignes lumineuses et non lumineuses, signalétique directionnelle et informationnelle, habillage de vitres, lettres découpées en relief, totems d’entrée.'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // Replace known placeholders only. Leave editorial changes and working drafts intact.
  await db.execute(sql`
    WITH refreshed AS (
      UPDATE "services"
      SET "description" = ${signageDescription}, "updated_at" = now()
      WHERE "title" = 'Signalétique' AND "description" = ${oldServiceDescription}
        AND "_status" = 'published'
      RETURNING "id", "updated_at"
    )
    UPDATE "_services_v" AS version
    SET "version_description" = ${signageDescription}, "version_updated_at" = refreshed."updated_at"
    FROM refreshed
    WHERE version."parent_id" = refreshed."id" AND version."latest" = true
      AND version."version__status" = 'published'
      AND version."version_description" = ${oldServiceDescription};
  `)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Editors can change these fields after the migration. A rollback preserves that content.
}
