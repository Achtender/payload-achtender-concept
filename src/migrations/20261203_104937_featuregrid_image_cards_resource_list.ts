import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_resource_list_items_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum_pages_blocks_resource_list_tone" AS ENUM('none', 'cream', 'mint');
  CREATE TYPE "public"."enum__pages_v_blocks_resource_list_items_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum__pages_v_blocks_resource_list_tone" AS ENUM('none', 'cream', 'mint');
  ALTER TYPE "public"."enum_pages_blocks_feature_grid_style" ADD VALUE 'imageCards';
  ALTER TYPE "public"."enum__pages_v_blocks_feature_grid_style" ADD VALUE 'imageCards';
  CREATE TABLE "pages_blocks_resource_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"link_type" "enum_pages_blocks_resource_list_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_file_id" integer
  );
  
  CREATE TABLE "pages_blocks_resource_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"tone" "enum_pages_blocks_resource_list_tone" DEFAULT 'none',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_resource_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"link_type" "enum__pages_v_blocks_resource_list_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_file_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_resource_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"tone" "enum__pages_v_blocks_resource_list_tone" DEFAULT 'none',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_feature_grid_items" ADD COLUMN "image_id" integer;
  ALTER TABLE "_pages_v_blocks_feature_grid_items" ADD COLUMN "image_id" integer;
  ALTER TABLE "pages_blocks_resource_list_items" ADD CONSTRAINT "pages_blocks_resource_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_resource_list_items" ADD CONSTRAINT "pages_blocks_resource_list_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_resource_list_items" ADD CONSTRAINT "pages_blocks_resource_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_resource_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_resource_list" ADD CONSTRAINT "pages_blocks_resource_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resource_list_items" ADD CONSTRAINT "_pages_v_blocks_resource_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resource_list_items" ADD CONSTRAINT "_pages_v_blocks_resource_list_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resource_list_items" ADD CONSTRAINT "_pages_v_blocks_resource_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_resource_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resource_list" ADD CONSTRAINT "_pages_v_blocks_resource_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_resource_list_items_order_idx" ON "pages_blocks_resource_list_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_resource_list_items_parent_id_idx" ON "pages_blocks_resource_list_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_resource_list_items_image_idx" ON "pages_blocks_resource_list_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_resource_list_items_link_link_file_idx" ON "pages_blocks_resource_list_items" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_resource_list_order_idx" ON "pages_blocks_resource_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_resource_list_parent_id_idx" ON "pages_blocks_resource_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_resource_list_path_idx" ON "pages_blocks_resource_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_resource_list_items_order_idx" ON "_pages_v_blocks_resource_list_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_resource_list_items_parent_id_idx" ON "_pages_v_blocks_resource_list_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_resource_list_items_image_idx" ON "_pages_v_blocks_resource_list_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_resource_list_items_link_link_file_idx" ON "_pages_v_blocks_resource_list_items" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_resource_list_order_idx" ON "_pages_v_blocks_resource_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_resource_list_parent_id_idx" ON "_pages_v_blocks_resource_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_resource_list_path_idx" ON "_pages_v_blocks_resource_list" USING btree ("_path");
  ALTER TABLE "pages_blocks_feature_grid_items" ADD CONSTRAINT "pages_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_grid_items" ADD CONSTRAINT "_pages_v_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_feature_grid_items_image_idx" ON "pages_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_feature_grid_items_image_idx" ON "_pages_v_blocks_feature_grid_items" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_resource_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_resource_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_resource_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_resource_list" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_resource_list_items" CASCADE;
  DROP TABLE "pages_blocks_resource_list" CASCADE;
  DROP TABLE "_pages_v_blocks_resource_list_items" CASCADE;
  DROP TABLE "_pages_v_blocks_resource_list" CASCADE;
  ALTER TABLE "pages_blocks_feature_grid_items" DROP CONSTRAINT "pages_blocks_feature_grid_items_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_feature_grid_items" DROP CONSTRAINT "_pages_v_blocks_feature_grid_items_image_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_feature_grid" ALTER COLUMN "style" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_feature_grid" ALTER COLUMN "style" SET DEFAULT 'plain'::text;
  DROP TYPE "public"."enum_pages_blocks_feature_grid_style";
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_style" AS ENUM('plain', 'cards');
  ALTER TABLE "pages_blocks_feature_grid" ALTER COLUMN "style" SET DEFAULT 'plain'::"public"."enum_pages_blocks_feature_grid_style";
  ALTER TABLE "pages_blocks_feature_grid" ALTER COLUMN "style" SET DATA TYPE "public"."enum_pages_blocks_feature_grid_style" USING "style"::"public"."enum_pages_blocks_feature_grid_style";
  ALTER TABLE "_pages_v_blocks_feature_grid" ALTER COLUMN "style" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_feature_grid" ALTER COLUMN "style" SET DEFAULT 'plain'::text;
  DROP TYPE "public"."enum__pages_v_blocks_feature_grid_style";
  CREATE TYPE "public"."enum__pages_v_blocks_feature_grid_style" AS ENUM('plain', 'cards');
  ALTER TABLE "_pages_v_blocks_feature_grid" ALTER COLUMN "style" SET DEFAULT 'plain'::"public"."enum__pages_v_blocks_feature_grid_style";
  ALTER TABLE "_pages_v_blocks_feature_grid" ALTER COLUMN "style" SET DATA TYPE "public"."enum__pages_v_blocks_feature_grid_style" USING "style"::"public"."enum__pages_v_blocks_feature_grid_style";
  DROP INDEX "pages_blocks_feature_grid_items_image_idx";
  DROP INDEX "_pages_v_blocks_feature_grid_items_image_idx";
  ALTER TABLE "pages_blocks_feature_grid_items" DROP COLUMN "image_id";
  ALTER TABLE "_pages_v_blocks_feature_grid_items" DROP COLUMN "image_id";
  DROP TYPE "public"."enum_pages_blocks_resource_list_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_resource_list_tone";
  DROP TYPE "public"."enum__pages_v_blocks_resource_list_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_resource_list_tone";`)
}
