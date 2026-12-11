import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_github_repos_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__github_repos_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "github_repos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"repo_url" varchar,
  	"homepage" varchar,
  	"language" varchar,
  	"stars" numeric DEFAULT 0,
  	"forks" numeric DEFAULT 0,
  	"featured" boolean DEFAULT true,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_github_repos_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_github_repos_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_description" varchar,
  	"version_repo_url" varchar,
  	"version_homepage" varchar,
  	"version_language" varchar,
  	"version_stars" numeric DEFAULT 0,
  	"version_forks" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT true,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__github_repos_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "github_repos_id" integer;
  ALTER TABLE "_github_repos_v" ADD CONSTRAINT "_github_repos_v_parent_id_github_repos_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."github_repos"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "github_repos_name_idx" ON "github_repos" USING btree ("name");
  CREATE INDEX "github_repos_updated_at_idx" ON "github_repos" USING btree ("updated_at");
  CREATE INDEX "github_repos_created_at_idx" ON "github_repos" USING btree ("created_at");
  CREATE INDEX "github_repos__status_idx" ON "github_repos" USING btree ("_status");
  CREATE INDEX "_github_repos_v_parent_idx" ON "_github_repos_v" USING btree ("parent_id");
  CREATE INDEX "_github_repos_v_version_version_name_idx" ON "_github_repos_v" USING btree ("version_name");
  CREATE INDEX "_github_repos_v_version_version_updated_at_idx" ON "_github_repos_v" USING btree ("version_updated_at");
  CREATE INDEX "_github_repos_v_version_version_created_at_idx" ON "_github_repos_v" USING btree ("version_created_at");
  CREATE INDEX "_github_repos_v_version_version__status_idx" ON "_github_repos_v" USING btree ("version__status");
  CREATE INDEX "_github_repos_v_created_at_idx" ON "_github_repos_v" USING btree ("created_at");
  CREATE INDEX "_github_repos_v_updated_at_idx" ON "_github_repos_v" USING btree ("updated_at");
  CREATE INDEX "_github_repos_v_latest_idx" ON "_github_repos_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_github_repos_fk" FOREIGN KEY ("github_repos_id") REFERENCES "public"."github_repos"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_github_repos_id_idx" ON "payload_locked_documents_rels" USING btree ("github_repos_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "github_repos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_github_repos_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "github_repos" CASCADE;
  DROP TABLE "_github_repos_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_github_repos_fk";
  
  DROP INDEX "payload_locked_documents_rels_github_repos_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "github_repos_id";
  DROP TYPE "public"."enum_github_repos_status";
  DROP TYPE "public"."enum__github_repos_v_version_status";`)
}
