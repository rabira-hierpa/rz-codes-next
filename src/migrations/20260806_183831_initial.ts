import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_apps_app_type" AS ENUM('location', 'web');
  CREATE TYPE "public"."enum_apps_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__apps_v_version_app_type" AS ENUM('location', 'web');
  CREATE TYPE "public"."enum__apps_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_projects_featured_detail_type" AS ENUM('thesis', 'research');
  CREATE TYPE "public"."enum_projects_featured_detail_accent" AS ENUM('primary', 'secondary', 'yellow');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_featured_detail_type" AS ENUM('thesis', 'research');
  CREATE TYPE "public"."enum__projects_v_version_featured_detail_accent" AS ENUM('primary', 'secondary', 'yellow');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_designs_category" AS ENUM('Posters', 'Magazines', 'Banners', 'Flyers', 'Brochures', 'Beauty & Fashion', 'Other Designs');
  CREATE TYPE "public"."enum_designs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__designs_v_version_category" AS ENUM('Posters', 'Magazines', 'Banners', 'Flyers', 'Brochures', 'Beauty & Fashion', 'Other Designs');
  CREATE TYPE "public"."enum__designs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_companies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__companies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_work_experience_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__work_experience_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_expertise_icon_key" AS ENUM('code', 'mapPin', 'browser', 'mail', 'lightbulb');
  CREATE TYPE "public"."enum_expertise_accent" AS ENUM('primary', 'secondary', 'yellow');
  CREATE TYPE "public"."enum_expertise_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__expertise_v_version_icon_key" AS ENUM('code', 'mapPin', 'browser', 'mail', 'lightbulb');
  CREATE TYPE "public"."enum__expertise_v_version_accent" AS ENUM('primary', 'secondary', 'yellow');
  CREATE TYPE "public"."enum__expertise_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "apps_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "apps" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_url" varchar,
  	"image_id" integer,
  	"app_type" "enum_apps_app_type" DEFAULT 'web',
  	"demo" varchar,
  	"link" varchar,
  	"discontinued" boolean DEFAULT false,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_apps_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_apps_v_version_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_apps_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_image_url" varchar,
  	"version_image_id" integer,
  	"version_app_type" "enum__apps_v_version_app_type" DEFAULT 'web',
  	"version_demo" varchar,
  	"version_link" varchar,
  	"version_discontinued" boolean DEFAULT false,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__apps_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "projects_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "projects_featured_detail_technologies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "projects_featured_detail_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"url" varchar,
  	"data" varchar,
  	"image_url" varchar,
  	"thumbnail_url" varchar,
  	"image_id" integer,
  	"featured" boolean DEFAULT false,
  	"featured_detail_subtitle" varchar,
  	"featured_detail_long_description" varchar,
  	"featured_detail_github" varchar,
  	"featured_detail_thesis" varchar,
  	"featured_detail_demo" varchar,
  	"featured_detail_type" "enum_projects_featured_detail_type",
  	"featured_detail_accent" "enum_projects_featured_detail_accent" DEFAULT 'primary',
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_projects_v_version_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_featured_detail_technologies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_featured_detail_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_url" varchar,
  	"version_data" varchar,
  	"version_image_url" varchar,
  	"version_thumbnail_url" varchar,
  	"version_image_id" integer,
  	"version_featured" boolean DEFAULT false,
  	"version_featured_detail_subtitle" varchar,
  	"version_featured_detail_long_description" varchar,
  	"version_featured_detail_github" varchar,
  	"version_featured_detail_thesis" varchar,
  	"version_featured_detail_demo" varchar,
  	"version_featured_detail_type" "enum__projects_v_version_featured_detail_type",
  	"version_featured_detail_accent" "enum__projects_v_version_featured_detail_accent" DEFAULT 'primary',
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "designs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_url" varchar,
  	"image_id" integer,
  	"category" "enum_designs_category" DEFAULT 'Other Designs',
  	"category_order" numeric,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_designs_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_designs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_image_url" varchar,
  	"version_image_id" integer,
  	"version_category" "enum__designs_v_version_category" DEFAULT 'Other Designs',
  	"version_category_order" numeric,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__designs_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "companies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_url" varchar,
  	"logo_id" integer,
  	"url" varchar,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_companies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_companies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_logo_url" varchar,
  	"version_logo_id" integer,
  	"version_url" varchar,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__companies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "work_experience_achievements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "work_experience" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"external_key" varchar,
  	"role" varchar,
  	"company" varchar,
  	"location" varchar,
  	"period" varchar,
  	"type" varchar,
  	"description" varchar,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_work_experience_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_work_experience_v_version_achievements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_work_experience_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_external_key" varchar,
  	"version_role" varchar,
  	"version_company" varchar,
  	"version_location" varchar,
  	"version_period" varchar,
  	"version_type" varchar,
  	"version_description" varchar,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__work_experience_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "expertise" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_key" "enum_expertise_icon_key" DEFAULT 'code',
  	"accent" "enum_expertise_accent" DEFAULT 'primary',
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_expertise_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_expertise_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_icon_key" "enum__expertise_v_version_icon_key" DEFAULT 'code',
  	"version_accent" "enum__expertise_v_version_accent" DEFAULT 'primary',
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__expertise_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"apps_id" integer,
  	"projects_id" integer,
  	"designs_id" integer,
  	"companies_id" integer,
  	"work_experience_id" integer,
  	"expertise_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "apps_tags" ADD CONSTRAINT "apps_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps" ADD CONSTRAINT "apps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_apps_v_version_tags" ADD CONSTRAINT "_apps_v_version_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_apps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_apps_v" ADD CONSTRAINT "_apps_v_parent_id_apps_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."apps"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_apps_v" ADD CONSTRAINT "_apps_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_tags" ADD CONSTRAINT "projects_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_featured_detail_technologies" ADD CONSTRAINT "projects_featured_detail_technologies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_featured_detail_highlights" ADD CONSTRAINT "projects_featured_detail_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_tags" ADD CONSTRAINT "_projects_v_version_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_featured_detail_technologies" ADD CONSTRAINT "_projects_v_version_featured_detail_technologies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_featured_detail_highlights" ADD CONSTRAINT "_projects_v_version_featured_detail_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "designs" ADD CONSTRAINT "designs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_designs_v" ADD CONSTRAINT "_designs_v_parent_id_designs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."designs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_designs_v" ADD CONSTRAINT "_designs_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "companies" ADD CONSTRAINT "companies_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_companies_v" ADD CONSTRAINT "_companies_v_parent_id_companies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."companies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_companies_v" ADD CONSTRAINT "_companies_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "work_experience_achievements" ADD CONSTRAINT "work_experience_achievements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."work_experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_work_experience_v_version_achievements" ADD CONSTRAINT "_work_experience_v_version_achievements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_work_experience_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_work_experience_v" ADD CONSTRAINT "_work_experience_v_parent_id_work_experience_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."work_experience"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_expertise_v" ADD CONSTRAINT "_expertise_v_parent_id_expertise_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."expertise"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_apps_fk" FOREIGN KEY ("apps_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_designs_fk" FOREIGN KEY ("designs_id") REFERENCES "public"."designs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_companies_fk" FOREIGN KEY ("companies_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_work_experience_fk" FOREIGN KEY ("work_experience_id") REFERENCES "public"."work_experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_expertise_fk" FOREIGN KEY ("expertise_id") REFERENCES "public"."expertise"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "apps_tags_order_idx" ON "apps_tags" USING btree ("_order");
  CREATE INDEX "apps_tags_parent_id_idx" ON "apps_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "apps_title_idx" ON "apps" USING btree ("title");
  CREATE INDEX "apps_image_idx" ON "apps" USING btree ("image_id");
  CREATE INDEX "apps_updated_at_idx" ON "apps" USING btree ("updated_at");
  CREATE INDEX "apps_created_at_idx" ON "apps" USING btree ("created_at");
  CREATE INDEX "apps__status_idx" ON "apps" USING btree ("_status");
  CREATE INDEX "_apps_v_version_tags_order_idx" ON "_apps_v_version_tags" USING btree ("_order");
  CREATE INDEX "_apps_v_version_tags_parent_id_idx" ON "_apps_v_version_tags" USING btree ("_parent_id");
  CREATE INDEX "_apps_v_parent_idx" ON "_apps_v" USING btree ("parent_id");
  CREATE INDEX "_apps_v_version_version_title_idx" ON "_apps_v" USING btree ("version_title");
  CREATE INDEX "_apps_v_version_version_image_idx" ON "_apps_v" USING btree ("version_image_id");
  CREATE INDEX "_apps_v_version_version_updated_at_idx" ON "_apps_v" USING btree ("version_updated_at");
  CREATE INDEX "_apps_v_version_version_created_at_idx" ON "_apps_v" USING btree ("version_created_at");
  CREATE INDEX "_apps_v_version_version__status_idx" ON "_apps_v" USING btree ("version__status");
  CREATE INDEX "_apps_v_created_at_idx" ON "_apps_v" USING btree ("created_at");
  CREATE INDEX "_apps_v_updated_at_idx" ON "_apps_v" USING btree ("updated_at");
  CREATE INDEX "_apps_v_latest_idx" ON "_apps_v" USING btree ("latest");
  CREATE INDEX "projects_tags_order_idx" ON "projects_tags" USING btree ("_order");
  CREATE INDEX "projects_tags_parent_id_idx" ON "projects_tags" USING btree ("_parent_id");
  CREATE INDEX "projects_featured_detail_technologies_order_idx" ON "projects_featured_detail_technologies" USING btree ("_order");
  CREATE INDEX "projects_featured_detail_technologies_parent_id_idx" ON "projects_featured_detail_technologies" USING btree ("_parent_id");
  CREATE INDEX "projects_featured_detail_highlights_order_idx" ON "projects_featured_detail_highlights" USING btree ("_order");
  CREATE INDEX "projects_featured_detail_highlights_parent_id_idx" ON "projects_featured_detail_highlights" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_title_idx" ON "projects" USING btree ("title");
  CREATE INDEX "projects_image_idx" ON "projects" USING btree ("image_id");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "_projects_v_version_tags_order_idx" ON "_projects_v_version_tags" USING btree ("_order");
  CREATE INDEX "_projects_v_version_tags_parent_id_idx" ON "_projects_v_version_tags" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_featured_detail_technologies_order_idx" ON "_projects_v_version_featured_detail_technologies" USING btree ("_order");
  CREATE INDEX "_projects_v_version_featured_detail_technologies_parent_id_idx" ON "_projects_v_version_featured_detail_technologies" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_featured_detail_highlights_order_idx" ON "_projects_v_version_featured_detail_highlights" USING btree ("_order");
  CREATE INDEX "_projects_v_version_featured_detail_highlights_parent_id_idx" ON "_projects_v_version_featured_detail_highlights" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_title_idx" ON "_projects_v" USING btree ("version_title");
  CREATE INDEX "_projects_v_version_version_image_idx" ON "_projects_v" USING btree ("version_image_id");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE UNIQUE INDEX "designs_image_url_idx" ON "designs" USING btree ("image_url");
  CREATE INDEX "designs_image_idx" ON "designs" USING btree ("image_id");
  CREATE INDEX "designs_updated_at_idx" ON "designs" USING btree ("updated_at");
  CREATE INDEX "designs_created_at_idx" ON "designs" USING btree ("created_at");
  CREATE INDEX "designs__status_idx" ON "designs" USING btree ("_status");
  CREATE INDEX "_designs_v_parent_idx" ON "_designs_v" USING btree ("parent_id");
  CREATE INDEX "_designs_v_version_version_image_url_idx" ON "_designs_v" USING btree ("version_image_url");
  CREATE INDEX "_designs_v_version_version_image_idx" ON "_designs_v" USING btree ("version_image_id");
  CREATE INDEX "_designs_v_version_version_updated_at_idx" ON "_designs_v" USING btree ("version_updated_at");
  CREATE INDEX "_designs_v_version_version_created_at_idx" ON "_designs_v" USING btree ("version_created_at");
  CREATE INDEX "_designs_v_version_version__status_idx" ON "_designs_v" USING btree ("version__status");
  CREATE INDEX "_designs_v_created_at_idx" ON "_designs_v" USING btree ("created_at");
  CREATE INDEX "_designs_v_updated_at_idx" ON "_designs_v" USING btree ("updated_at");
  CREATE INDEX "_designs_v_latest_idx" ON "_designs_v" USING btree ("latest");
  CREATE UNIQUE INDEX "companies_name_idx" ON "companies" USING btree ("name");
  CREATE INDEX "companies_logo_idx" ON "companies" USING btree ("logo_id");
  CREATE INDEX "companies_updated_at_idx" ON "companies" USING btree ("updated_at");
  CREATE INDEX "companies_created_at_idx" ON "companies" USING btree ("created_at");
  CREATE INDEX "companies__status_idx" ON "companies" USING btree ("_status");
  CREATE INDEX "_companies_v_parent_idx" ON "_companies_v" USING btree ("parent_id");
  CREATE INDEX "_companies_v_version_version_name_idx" ON "_companies_v" USING btree ("version_name");
  CREATE INDEX "_companies_v_version_version_logo_idx" ON "_companies_v" USING btree ("version_logo_id");
  CREATE INDEX "_companies_v_version_version_updated_at_idx" ON "_companies_v" USING btree ("version_updated_at");
  CREATE INDEX "_companies_v_version_version_created_at_idx" ON "_companies_v" USING btree ("version_created_at");
  CREATE INDEX "_companies_v_version_version__status_idx" ON "_companies_v" USING btree ("version__status");
  CREATE INDEX "_companies_v_created_at_idx" ON "_companies_v" USING btree ("created_at");
  CREATE INDEX "_companies_v_updated_at_idx" ON "_companies_v" USING btree ("updated_at");
  CREATE INDEX "_companies_v_latest_idx" ON "_companies_v" USING btree ("latest");
  CREATE INDEX "work_experience_achievements_order_idx" ON "work_experience_achievements" USING btree ("_order");
  CREATE INDEX "work_experience_achievements_parent_id_idx" ON "work_experience_achievements" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "work_experience_external_key_idx" ON "work_experience" USING btree ("external_key");
  CREATE INDEX "work_experience_updated_at_idx" ON "work_experience" USING btree ("updated_at");
  CREATE INDEX "work_experience_created_at_idx" ON "work_experience" USING btree ("created_at");
  CREATE INDEX "work_experience__status_idx" ON "work_experience" USING btree ("_status");
  CREATE INDEX "_work_experience_v_version_achievements_order_idx" ON "_work_experience_v_version_achievements" USING btree ("_order");
  CREATE INDEX "_work_experience_v_version_achievements_parent_id_idx" ON "_work_experience_v_version_achievements" USING btree ("_parent_id");
  CREATE INDEX "_work_experience_v_parent_idx" ON "_work_experience_v" USING btree ("parent_id");
  CREATE INDEX "_work_experience_v_version_version_external_key_idx" ON "_work_experience_v" USING btree ("version_external_key");
  CREATE INDEX "_work_experience_v_version_version_updated_at_idx" ON "_work_experience_v" USING btree ("version_updated_at");
  CREATE INDEX "_work_experience_v_version_version_created_at_idx" ON "_work_experience_v" USING btree ("version_created_at");
  CREATE INDEX "_work_experience_v_version_version__status_idx" ON "_work_experience_v" USING btree ("version__status");
  CREATE INDEX "_work_experience_v_created_at_idx" ON "_work_experience_v" USING btree ("created_at");
  CREATE INDEX "_work_experience_v_updated_at_idx" ON "_work_experience_v" USING btree ("updated_at");
  CREATE INDEX "_work_experience_v_latest_idx" ON "_work_experience_v" USING btree ("latest");
  CREATE UNIQUE INDEX "expertise_title_idx" ON "expertise" USING btree ("title");
  CREATE INDEX "expertise_updated_at_idx" ON "expertise" USING btree ("updated_at");
  CREATE INDEX "expertise_created_at_idx" ON "expertise" USING btree ("created_at");
  CREATE INDEX "expertise__status_idx" ON "expertise" USING btree ("_status");
  CREATE INDEX "_expertise_v_parent_idx" ON "_expertise_v" USING btree ("parent_id");
  CREATE INDEX "_expertise_v_version_version_title_idx" ON "_expertise_v" USING btree ("version_title");
  CREATE INDEX "_expertise_v_version_version_updated_at_idx" ON "_expertise_v" USING btree ("version_updated_at");
  CREATE INDEX "_expertise_v_version_version_created_at_idx" ON "_expertise_v" USING btree ("version_created_at");
  CREATE INDEX "_expertise_v_version_version__status_idx" ON "_expertise_v" USING btree ("version__status");
  CREATE INDEX "_expertise_v_created_at_idx" ON "_expertise_v" USING btree ("created_at");
  CREATE INDEX "_expertise_v_updated_at_idx" ON "_expertise_v" USING btree ("updated_at");
  CREATE INDEX "_expertise_v_latest_idx" ON "_expertise_v" USING btree ("latest");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_apps_id_idx" ON "payload_locked_documents_rels" USING btree ("apps_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_designs_id_idx" ON "payload_locked_documents_rels" USING btree ("designs_id");
  CREATE INDEX "payload_locked_documents_rels_companies_id_idx" ON "payload_locked_documents_rels" USING btree ("companies_id");
  CREATE INDEX "payload_locked_documents_rels_work_experience_id_idx" ON "payload_locked_documents_rels" USING btree ("work_experience_id");
  CREATE INDEX "payload_locked_documents_rels_expertise_id_idx" ON "payload_locked_documents_rels" USING btree ("expertise_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "apps_tags" CASCADE;
  DROP TABLE "apps" CASCADE;
  DROP TABLE "_apps_v_version_tags" CASCADE;
  DROP TABLE "_apps_v" CASCADE;
  DROP TABLE "projects_tags" CASCADE;
  DROP TABLE "projects_featured_detail_technologies" CASCADE;
  DROP TABLE "projects_featured_detail_highlights" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "_projects_v_version_tags" CASCADE;
  DROP TABLE "_projects_v_version_featured_detail_technologies" CASCADE;
  DROP TABLE "_projects_v_version_featured_detail_highlights" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "designs" CASCADE;
  DROP TABLE "_designs_v" CASCADE;
  DROP TABLE "companies" CASCADE;
  DROP TABLE "_companies_v" CASCADE;
  DROP TABLE "work_experience_achievements" CASCADE;
  DROP TABLE "work_experience" CASCADE;
  DROP TABLE "_work_experience_v_version_achievements" CASCADE;
  DROP TABLE "_work_experience_v" CASCADE;
  DROP TABLE "expertise" CASCADE;
  DROP TABLE "_expertise_v" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TYPE "public"."enum_apps_app_type";
  DROP TYPE "public"."enum_apps_status";
  DROP TYPE "public"."enum__apps_v_version_app_type";
  DROP TYPE "public"."enum__apps_v_version_status";
  DROP TYPE "public"."enum_projects_featured_detail_type";
  DROP TYPE "public"."enum_projects_featured_detail_accent";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_featured_detail_type";
  DROP TYPE "public"."enum__projects_v_version_featured_detail_accent";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_designs_category";
  DROP TYPE "public"."enum_designs_status";
  DROP TYPE "public"."enum__designs_v_version_category";
  DROP TYPE "public"."enum__designs_v_version_status";
  DROP TYPE "public"."enum_companies_status";
  DROP TYPE "public"."enum__companies_v_version_status";
  DROP TYPE "public"."enum_work_experience_status";
  DROP TYPE "public"."enum__work_experience_v_version_status";
  DROP TYPE "public"."enum_expertise_icon_key";
  DROP TYPE "public"."enum_expertise_accent";
  DROP TYPE "public"."enum_expertise_status";
  DROP TYPE "public"."enum__expertise_v_version_icon_key";
  DROP TYPE "public"."enum__expertise_v_version_accent";
  DROP TYPE "public"."enum__expertise_v_version_status";`)
}
