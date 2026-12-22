// De SQL die de collectie News (Reisnieuws) in de database zet: twee enums per
// soort, de tabellen news en _news_v (versies), hun indexen en sleutels, en de
// kolom news_id in payload_locked_documents_rels. Elke stap controleert eerst
// of hij al bestaat, dus vaker draaien is veilig en bestaande gegevens blijven
// ongemoeid. Gedeeld door de Payload-migratie en het productiescript.
module.exports = [
  `DO $$ BEGIN
     IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enum_news_status') THEN
       CREATE TYPE "public"."enum_news_status" AS ENUM('draft', 'published');
     END IF;
     IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enum_news_category') THEN
       CREATE TYPE "public"."enum_news_category" AS ENUM('bestemming', 'reistip', 'branchenieuws', 'fotografie', 'overig');
     END IF;
     IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enum__news_v_version_status') THEN
       CREATE TYPE "public"."enum__news_v_version_status" AS ENUM('draft', 'published');
     END IF;
     IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enum__news_v_version_category') THEN
       CREATE TYPE "public"."enum__news_v_version_category" AS ENUM('bestemming', 'reistip', 'branchenieuws', 'fotografie', 'overig');
     END IF;
   END $$;`,
  `CREATE TABLE IF NOT EXISTS "news" (
     "id" serial PRIMARY KEY NOT NULL,
     "title" varchar,
     "slug" varchar,
     "status" "enum_news_status" DEFAULT 'draft',
     "published_date" timestamp(3) with time zone,
     "hero_image_id" integer,
     "excerpt" varchar,
     "content" jsonb,
     "category" "enum_news_category" DEFAULT 'overig',
     "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
     "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
     "_status" "enum_news_status" DEFAULT 'draft'
   );`,
  `CREATE TABLE IF NOT EXISTS "_news_v" (
     "id" serial PRIMARY KEY NOT NULL,
     "parent_id" integer,
     "version_title" varchar,
     "version_slug" varchar,
     "version_status" "enum__news_v_version_status" DEFAULT 'draft',
     "version_published_date" timestamp(3) with time zone,
     "version_hero_image_id" integer,
     "version_excerpt" varchar,
     "version_content" jsonb,
     "version_category" "enum__news_v_version_category" DEFAULT 'overig',
     "version_updated_at" timestamp(3) with time zone,
     "version_created_at" timestamp(3) with time zone,
     "version__status" "enum__news_v_version_status" DEFAULT 'draft',
     "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
     "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
     "latest" boolean
   );`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "news_id" integer;`,
  `DO $$ BEGIN
     IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'news_hero_image_id_media_id_fk') THEN
       ALTER TABLE "news" ADD CONSTRAINT "news_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null;
     END IF;
     IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_news_v_parent_id_news_id_fk') THEN
       ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_parent_id_news_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."news"("id") ON DELETE set null;
     END IF;
     IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_news_v_version_hero_image_id_media_id_fk') THEN
       ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null;
     END IF;
     IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'payload_locked_documents_rels_news_fk') THEN
       ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade;
     END IF;
   END $$;`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "news_slug_idx" ON "news" USING btree ("slug");`,
  `CREATE INDEX IF NOT EXISTS "news_hero_image_idx" ON "news" USING btree ("hero_image_id");`,
  `CREATE INDEX IF NOT EXISTS "news_updated_at_idx" ON "news" USING btree ("updated_at");`,
  `CREATE INDEX IF NOT EXISTS "news_created_at_idx" ON "news" USING btree ("created_at");`,
  `CREATE INDEX IF NOT EXISTS "news__status_idx" ON "news" USING btree ("_status");`,
  `CREATE INDEX IF NOT EXISTS "_news_v_parent_idx" ON "_news_v" USING btree ("parent_id");`,
  `CREATE INDEX IF NOT EXISTS "_news_v_version_version_slug_idx" ON "_news_v" USING btree ("version_slug");`,
  `CREATE INDEX IF NOT EXISTS "_news_v_version_version_hero_image_idx" ON "_news_v" USING btree ("version_hero_image_id");`,
  `CREATE INDEX IF NOT EXISTS "_news_v_version_version_updated_at_idx" ON "_news_v" USING btree ("version_updated_at");`,
  `CREATE INDEX IF NOT EXISTS "_news_v_version_version_created_at_idx" ON "_news_v" USING btree ("version_created_at");`,
  `CREATE INDEX IF NOT EXISTS "_news_v_version_version__status_idx" ON "_news_v" USING btree ("version__status");`,
  `CREATE INDEX IF NOT EXISTS "_news_v_created_at_idx" ON "_news_v" USING btree ("created_at");`,
  `CREATE INDEX IF NOT EXISTS "_news_v_updated_at_idx" ON "_news_v" USING btree ("updated_at");`,
  `CREATE INDEX IF NOT EXISTS "_news_v_latest_idx" ON "_news_v" USING btree ("latest");`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_news_id_idx" ON "payload_locked_documents_rels" USING btree ("news_id");`,
]
