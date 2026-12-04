import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_accordion_items_type" AS ENUM('text', 'link');
  CREATE TYPE "public"."enum_pages_blocks_accordion_items_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum__pages_v_blocks_accordion_items_type" AS ENUM('text', 'link');
  CREATE TYPE "public"."enum__pages_v_blocks_accordion_items_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum_posts_blocks_accordion_items_type" AS ENUM('text', 'link');
  CREATE TYPE "public"."enum_posts_blocks_accordion_items_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum__posts_v_blocks_accordion_items_type" AS ENUM('text', 'link');
  CREATE TYPE "public"."enum__posts_v_blocks_accordion_items_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum_projects_blocks_accordion_items_type" AS ENUM('text', 'link');
  CREATE TYPE "public"."enum_projects_blocks_accordion_items_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum__projects_v_blocks_accordion_items_type" AS ENUM('text', 'link');
  CREATE TYPE "public"."enum__projects_v_blocks_accordion_items_link_type" AS ENUM('reference', 'custom', 'file');
  ALTER TABLE "pages_blocks_accordion_items" ADD COLUMN "type" "enum_pages_blocks_accordion_items_type" DEFAULT 'text';
  ALTER TABLE "pages_blocks_accordion_items" ADD COLUMN "description" varchar;
  ALTER TABLE "pages_blocks_accordion_items" ADD COLUMN "link_type" "enum_pages_blocks_accordion_items_link_type" DEFAULT 'reference';
  ALTER TABLE "pages_blocks_accordion_items" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "pages_blocks_accordion_items" ADD COLUMN "link_url" varchar;
  ALTER TABLE "pages_blocks_accordion_items" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_accordion" ADD COLUMN "intro" varchar;
  ALTER TABLE "_pages_v_blocks_accordion_items" ADD COLUMN "type" "enum__pages_v_blocks_accordion_items_type" DEFAULT 'text';
  ALTER TABLE "_pages_v_blocks_accordion_items" ADD COLUMN "description" varchar;
  ALTER TABLE "_pages_v_blocks_accordion_items" ADD COLUMN "link_type" "enum__pages_v_blocks_accordion_items_link_type" DEFAULT 'reference';
  ALTER TABLE "_pages_v_blocks_accordion_items" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "_pages_v_blocks_accordion_items" ADD COLUMN "link_url" varchar;
  ALTER TABLE "_pages_v_blocks_accordion_items" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_accordion" ADD COLUMN "intro" varchar;
  ALTER TABLE "posts_blocks_accordion_items" ADD COLUMN "type" "enum_posts_blocks_accordion_items_type" DEFAULT 'text';
  ALTER TABLE "posts_blocks_accordion_items" ADD COLUMN "description" varchar;
  ALTER TABLE "posts_blocks_accordion_items" ADD COLUMN "link_type" "enum_posts_blocks_accordion_items_link_type" DEFAULT 'reference';
  ALTER TABLE "posts_blocks_accordion_items" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "posts_blocks_accordion_items" ADD COLUMN "link_url" varchar;
  ALTER TABLE "posts_blocks_accordion_items" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "posts_blocks_accordion" ADD COLUMN "intro" varchar;
  ALTER TABLE "_posts_v_blocks_accordion_items" ADD COLUMN "type" "enum__posts_v_blocks_accordion_items_type" DEFAULT 'text';
  ALTER TABLE "_posts_v_blocks_accordion_items" ADD COLUMN "description" varchar;
  ALTER TABLE "_posts_v_blocks_accordion_items" ADD COLUMN "link_type" "enum__posts_v_blocks_accordion_items_link_type" DEFAULT 'reference';
  ALTER TABLE "_posts_v_blocks_accordion_items" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "_posts_v_blocks_accordion_items" ADD COLUMN "link_url" varchar;
  ALTER TABLE "_posts_v_blocks_accordion_items" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_posts_v_blocks_accordion" ADD COLUMN "intro" varchar;
  ALTER TABLE "projects_blocks_accordion_items" ADD COLUMN "type" "enum_projects_blocks_accordion_items_type" DEFAULT 'text';
  ALTER TABLE "projects_blocks_accordion_items" ADD COLUMN "description" varchar;
  ALTER TABLE "projects_blocks_accordion_items" ADD COLUMN "link_type" "enum_projects_blocks_accordion_items_link_type" DEFAULT 'reference';
  ALTER TABLE "projects_blocks_accordion_items" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "projects_blocks_accordion_items" ADD COLUMN "link_url" varchar;
  ALTER TABLE "projects_blocks_accordion_items" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "projects_blocks_accordion" ADD COLUMN "intro" varchar;
  ALTER TABLE "_projects_v_blocks_accordion_items" ADD COLUMN "type" "enum__projects_v_blocks_accordion_items_type" DEFAULT 'text';
  ALTER TABLE "_projects_v_blocks_accordion_items" ADD COLUMN "description" varchar;
  ALTER TABLE "_projects_v_blocks_accordion_items" ADD COLUMN "link_type" "enum__projects_v_blocks_accordion_items_link_type" DEFAULT 'reference';
  ALTER TABLE "_projects_v_blocks_accordion_items" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "_projects_v_blocks_accordion_items" ADD COLUMN "link_url" varchar;
  ALTER TABLE "_projects_v_blocks_accordion_items" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_projects_v_blocks_accordion" ADD COLUMN "intro" varchar;
  ALTER TABLE "pages_blocks_accordion_items" ADD CONSTRAINT "pages_blocks_accordion_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_accordion_items" ADD CONSTRAINT "_pages_v_blocks_accordion_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_accordion_items" ADD CONSTRAINT "posts_blocks_accordion_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_accordion_items" ADD CONSTRAINT "_posts_v_blocks_accordion_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_accordion_items" ADD CONSTRAINT "projects_blocks_accordion_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_accordion_items" ADD CONSTRAINT "_projects_v_blocks_accordion_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_accordion_items_link_link_file_idx" ON "pages_blocks_accordion_items" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_accordion_items_link_link_file_idx" ON "_pages_v_blocks_accordion_items" USING btree ("link_file_id");
  CREATE INDEX "posts_blocks_accordion_items_link_link_file_idx" ON "posts_blocks_accordion_items" USING btree ("link_file_id");
  CREATE INDEX "_posts_v_blocks_accordion_items_link_link_file_idx" ON "_posts_v_blocks_accordion_items" USING btree ("link_file_id");
  CREATE INDEX "projects_blocks_accordion_items_link_link_file_idx" ON "projects_blocks_accordion_items" USING btree ("link_file_id");
  CREATE INDEX "_projects_v_blocks_accordion_items_link_link_file_idx" ON "_projects_v_blocks_accordion_items" USING btree ("link_file_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_accordion_items" DROP CONSTRAINT "pages_blocks_accordion_items_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_accordion_items" DROP CONSTRAINT "_pages_v_blocks_accordion_items_link_file_id_media_id_fk";
  
  ALTER TABLE "posts_blocks_accordion_items" DROP CONSTRAINT "posts_blocks_accordion_items_link_file_id_media_id_fk";
  
  ALTER TABLE "_posts_v_blocks_accordion_items" DROP CONSTRAINT "_posts_v_blocks_accordion_items_link_file_id_media_id_fk";
  
  ALTER TABLE "projects_blocks_accordion_items" DROP CONSTRAINT "projects_blocks_accordion_items_link_file_id_media_id_fk";
  
  ALTER TABLE "_projects_v_blocks_accordion_items" DROP CONSTRAINT "_projects_v_blocks_accordion_items_link_file_id_media_id_fk";
  
  DROP INDEX "pages_blocks_accordion_items_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_accordion_items_link_link_file_idx";
  DROP INDEX "posts_blocks_accordion_items_link_link_file_idx";
  DROP INDEX "_posts_v_blocks_accordion_items_link_link_file_idx";
  DROP INDEX "projects_blocks_accordion_items_link_link_file_idx";
  DROP INDEX "_projects_v_blocks_accordion_items_link_link_file_idx";
  ALTER TABLE "pages_blocks_accordion_items" DROP COLUMN "type";
  ALTER TABLE "pages_blocks_accordion_items" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_accordion_items" DROP COLUMN "link_type";
  ALTER TABLE "pages_blocks_accordion_items" DROP COLUMN "link_new_tab";
  ALTER TABLE "pages_blocks_accordion_items" DROP COLUMN "link_url";
  ALTER TABLE "pages_blocks_accordion_items" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_accordion" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_accordion_items" DROP COLUMN "type";
  ALTER TABLE "_pages_v_blocks_accordion_items" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_accordion_items" DROP COLUMN "link_type";
  ALTER TABLE "_pages_v_blocks_accordion_items" DROP COLUMN "link_new_tab";
  ALTER TABLE "_pages_v_blocks_accordion_items" DROP COLUMN "link_url";
  ALTER TABLE "_pages_v_blocks_accordion_items" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_accordion" DROP COLUMN "intro";
  ALTER TABLE "posts_blocks_accordion_items" DROP COLUMN "type";
  ALTER TABLE "posts_blocks_accordion_items" DROP COLUMN "description";
  ALTER TABLE "posts_blocks_accordion_items" DROP COLUMN "link_type";
  ALTER TABLE "posts_blocks_accordion_items" DROP COLUMN "link_new_tab";
  ALTER TABLE "posts_blocks_accordion_items" DROP COLUMN "link_url";
  ALTER TABLE "posts_blocks_accordion_items" DROP COLUMN "link_file_id";
  ALTER TABLE "posts_blocks_accordion" DROP COLUMN "intro";
  ALTER TABLE "_posts_v_blocks_accordion_items" DROP COLUMN "type";
  ALTER TABLE "_posts_v_blocks_accordion_items" DROP COLUMN "description";
  ALTER TABLE "_posts_v_blocks_accordion_items" DROP COLUMN "link_type";
  ALTER TABLE "_posts_v_blocks_accordion_items" DROP COLUMN "link_new_tab";
  ALTER TABLE "_posts_v_blocks_accordion_items" DROP COLUMN "link_url";
  ALTER TABLE "_posts_v_blocks_accordion_items" DROP COLUMN "link_file_id";
  ALTER TABLE "_posts_v_blocks_accordion" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_accordion_items" DROP COLUMN "type";
  ALTER TABLE "projects_blocks_accordion_items" DROP COLUMN "description";
  ALTER TABLE "projects_blocks_accordion_items" DROP COLUMN "link_type";
  ALTER TABLE "projects_blocks_accordion_items" DROP COLUMN "link_new_tab";
  ALTER TABLE "projects_blocks_accordion_items" DROP COLUMN "link_url";
  ALTER TABLE "projects_blocks_accordion_items" DROP COLUMN "link_file_id";
  ALTER TABLE "projects_blocks_accordion" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_accordion_items" DROP COLUMN "type";
  ALTER TABLE "_projects_v_blocks_accordion_items" DROP COLUMN "description";
  ALTER TABLE "_projects_v_blocks_accordion_items" DROP COLUMN "link_type";
  ALTER TABLE "_projects_v_blocks_accordion_items" DROP COLUMN "link_new_tab";
  ALTER TABLE "_projects_v_blocks_accordion_items" DROP COLUMN "link_url";
  ALTER TABLE "_projects_v_blocks_accordion_items" DROP COLUMN "link_file_id";
  ALTER TABLE "_projects_v_blocks_accordion" DROP COLUMN "intro";
  DROP TYPE "public"."enum_pages_blocks_accordion_items_type";
  DROP TYPE "public"."enum_pages_blocks_accordion_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_accordion_items_type";
  DROP TYPE "public"."enum__pages_v_blocks_accordion_items_link_type";
  DROP TYPE "public"."enum_posts_blocks_accordion_items_type";
  DROP TYPE "public"."enum_posts_blocks_accordion_items_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_accordion_items_type";
  DROP TYPE "public"."enum__posts_v_blocks_accordion_items_link_type";
  DROP TYPE "public"."enum_projects_blocks_accordion_items_type";
  DROP TYPE "public"."enum_projects_blocks_accordion_items_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_accordion_items_type";
  DROP TYPE "public"."enum__projects_v_blocks_accordion_items_link_type";`)
}
