import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_showcase_cards_items_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum_pages_blocks_showcase_cards_panel_tone" AS ENUM('muted', 'cream', 'mint');
  CREATE TYPE "public"."enum_pages_blocks_showcase_cards_tone" AS ENUM('none', 'cream', 'mint');
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_cards_items_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_cards_panel_tone" AS ENUM('muted', 'cream', 'mint');
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_cards_tone" AS ENUM('none', 'cream', 'mint');
  CREATE TABLE "pages_blocks_showcase_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"visual_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_showcase_cards_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_file_id" integer,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_showcase_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"panel_tone" "enum_pages_blocks_showcase_cards_panel_tone" DEFAULT 'muted',
  	"tone" "enum_pages_blocks_showcase_cards_tone" DEFAULT 'none',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_showcase_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"visual_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_showcase_cards_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_file_id" integer,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_showcase_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"panel_tone" "enum__pages_v_blocks_showcase_cards_panel_tone" DEFAULT 'muted',
  	"tone" "enum__pages_v_blocks_showcase_cards_tone" DEFAULT 'none',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_showcase_cards_items" ADD CONSTRAINT "pages_blocks_showcase_cards_items_visual_id_media_id_fk" FOREIGN KEY ("visual_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_showcase_cards_items" ADD CONSTRAINT "pages_blocks_showcase_cards_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_showcase_cards_items" ADD CONSTRAINT "pages_blocks_showcase_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_showcase_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_showcase_cards" ADD CONSTRAINT "pages_blocks_showcase_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showcase_cards_items" ADD CONSTRAINT "_pages_v_blocks_showcase_cards_items_visual_id_media_id_fk" FOREIGN KEY ("visual_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showcase_cards_items" ADD CONSTRAINT "_pages_v_blocks_showcase_cards_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showcase_cards_items" ADD CONSTRAINT "_pages_v_blocks_showcase_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_showcase_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showcase_cards" ADD CONSTRAINT "_pages_v_blocks_showcase_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_showcase_cards_items_order_idx" ON "pages_blocks_showcase_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_showcase_cards_items_parent_id_idx" ON "pages_blocks_showcase_cards_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_showcase_cards_items_visual_idx" ON "pages_blocks_showcase_cards_items" USING btree ("visual_id");
  CREATE INDEX "pages_blocks_showcase_cards_items_link_link_file_idx" ON "pages_blocks_showcase_cards_items" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_showcase_cards_order_idx" ON "pages_blocks_showcase_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_showcase_cards_parent_id_idx" ON "pages_blocks_showcase_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_showcase_cards_path_idx" ON "pages_blocks_showcase_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_showcase_cards_items_order_idx" ON "_pages_v_blocks_showcase_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_showcase_cards_items_parent_id_idx" ON "_pages_v_blocks_showcase_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_showcase_cards_items_visual_idx" ON "_pages_v_blocks_showcase_cards_items" USING btree ("visual_id");
  CREATE INDEX "_pages_v_blocks_showcase_cards_items_link_link_file_idx" ON "_pages_v_blocks_showcase_cards_items" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_showcase_cards_order_idx" ON "_pages_v_blocks_showcase_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_showcase_cards_parent_id_idx" ON "_pages_v_blocks_showcase_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_showcase_cards_path_idx" ON "_pages_v_blocks_showcase_cards" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_showcase_cards_items" CASCADE;
  DROP TABLE "pages_blocks_showcase_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_showcase_cards_items" CASCADE;
  DROP TABLE "_pages_v_blocks_showcase_cards" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_showcase_cards_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_showcase_cards_panel_tone";
  DROP TYPE "public"."enum_pages_blocks_showcase_cards_tone";
  DROP TYPE "public"."enum__pages_v_blocks_showcase_cards_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_showcase_cards_panel_tone";
  DROP TYPE "public"."enum__pages_v_blocks_showcase_cards_tone";`)
}
