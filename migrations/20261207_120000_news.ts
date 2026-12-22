import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import statements from './news-sql.cjs'

/**
 * De collectie News (Reisnieuws, /reisnieuws) kwam in mei 2026 in het schema,
 * na de eerste migratie, maar kreeg zelf nooit een migratie. Lokaal maakte
 * Payload de tabellen in dev-modus vanzelf aan; op productie bestonden ze niet,
 * waardoor /reisnieuws een 500 gaf. Deze migratie zet ze alsnog neer. Elke stap
 * controleert eerst of hij al bestaat (zie news-sql.cjs), dus hij is veilig op
 * een database waar de tabellen er al zijn.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const statement of statements as string[]) {
    await db.execute(sql.raw(statement))
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_news_fk";`)
  await db.execute(sql`ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "news_id";`)
  await db.execute(sql`DROP TABLE IF EXISTS "_news_v" CASCADE;`)
  await db.execute(sql`DROP TABLE IF EXISTS "news" CASCADE;`)
  await db.execute(sql`DROP TYPE IF EXISTS "public"."enum__news_v_version_category";`)
  await db.execute(sql`DROP TYPE IF EXISTS "public"."enum__news_v_version_status";`)
  await db.execute(sql`DROP TYPE IF EXISTS "public"."enum_news_category";`)
  await db.execute(sql`DROP TYPE IF EXISTS "public"."enum_news_status";`)
}
