import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_posts_blocks_gallery_layout" AS ENUM('pairs', 'single', 'row', 'strip');
  CREATE TYPE "public"."enum_posts_blocks_gallery_label_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum_posts_blocks_accordion_items_links_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum_posts_blocks_accordion_tone" AS ENUM('none', 'cream', 'mint');
  CREATE TYPE "public"."enum_posts_blocks_text_columns_links_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum_posts_blocks_text_links_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum_posts_blocks_text_layout" AS ENUM('sideHeading', 'sideLabel', 'split', 'stacked');
  CREATE TYPE "public"."enum_posts_blocks_text_tone" AS ENUM('none', 'cream', 'mint', 'yellow', 'dark');
  CREATE TYPE "public"."enum__posts_v_blocks_gallery_layout" AS ENUM('pairs', 'single', 'row', 'strip');
  CREATE TYPE "public"."enum__posts_v_blocks_gallery_label_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum__posts_v_blocks_accordion_items_links_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum__posts_v_blocks_accordion_tone" AS ENUM('none', 'cream', 'mint');
  CREATE TYPE "public"."enum__posts_v_blocks_text_columns_links_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum__posts_v_blocks_text_links_link_type" AS ENUM('reference', 'custom', 'file');
  CREATE TYPE "public"."enum__posts_v_blocks_text_layout" AS ENUM('sideHeading', 'sideLabel', 'split', 'stacked');
  CREATE TYPE "public"."enum__posts_v_blocks_text_tone" AS ENUM('none', 'cream', 'mint', 'yellow', 'dark');
  ALTER TYPE "public"."enum_pages_blocks_statement_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_text_columns_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_text_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_media_text_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_accordion_items_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_feature_grid_items_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_link_list_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_gallery_label_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_collection_feed_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_call_to_action_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_pricing_plans_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_event_card_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_pages_blocks_project_reveal_label_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_statement_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_text_columns_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_text_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_media_text_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_accordion_items_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_feature_grid_items_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_link_list_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_gallery_label_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_collection_feed_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_call_to_action_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_pricing_plans_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_event_card_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__pages_v_blocks_project_reveal_label_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_projects_blocks_gallery_label_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_projects_blocks_project_reveal_label_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_projects_blocks_text_columns_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_projects_blocks_text_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_projects_blocks_accordion_items_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_projects_blocks_link_list_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_projects_blocks_media_text_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_projects_blocks_call_to_action_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__projects_v_blocks_gallery_label_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__projects_v_blocks_project_reveal_label_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__projects_v_blocks_text_columns_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__projects_v_blocks_text_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__projects_v_blocks_accordion_items_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__projects_v_blocks_link_list_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__projects_v_blocks_media_text_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum__projects_v_blocks_call_to_action_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_header_main_nav_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_header_menu_nav_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_header_cta_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_footer_social_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_footer_footer_nav_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_footer_legal_links_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_settings_project_cta_link_type" ADD VALUE 'file';
  ALTER TYPE "public"."enum_settings_project_badge_link_type" ADD VALUE 'file';
  CREATE TABLE "posts_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "posts_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_posts_blocks_gallery_layout" DEFAULT 'pairs',
  	"label" varchar,
  	"label_link_type" "enum_posts_blocks_gallery_label_link_type" DEFAULT 'reference',
  	"label_link_new_tab" boolean,
  	"label_link_url" varchar,
  	"label_link_file_id" integer,
  	"label_link_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_accordion_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_accordion_items_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_file_id" integer,
  	"link_label" varchar
  );
  
  CREATE TABLE "posts_blocks_accordion_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar,
  	"content" jsonb
  );
  
  CREATE TABLE "posts_blocks_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"open_first" boolean DEFAULT false,
  	"structured_data" boolean DEFAULT false,
  	"tone" "enum_posts_blocks_accordion_tone" DEFAULT 'none',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_text_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_text_columns_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_file_id" integer,
  	"link_label" varchar
  );
  
  CREATE TABLE "posts_blocks_text_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb
  );
  
  CREATE TABLE "posts_blocks_text_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_text_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_file_id" integer,
  	"link_label" varchar
  );
  
  CREATE TABLE "posts_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_posts_blocks_text_layout" DEFAULT 'sideHeading',
  	"label" varchar,
  	"heading" varchar,
  	"badge" varchar,
  	"tone" "enum_posts_blocks_text_tone" DEFAULT 'none',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"projects_id" integer
  );
  
  CREATE TABLE "_posts_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__posts_v_blocks_gallery_layout" DEFAULT 'pairs',
  	"label" varchar,
  	"label_link_type" "enum__posts_v_blocks_gallery_label_link_type" DEFAULT 'reference',
  	"label_link_new_tab" boolean,
  	"label_link_url" varchar,
  	"label_link_file_id" integer,
  	"label_link_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_accordion_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_accordion_items_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_file_id" integer,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_accordion_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar,
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"open_first" boolean DEFAULT false,
  	"structured_data" boolean DEFAULT false,
  	"tone" "enum__posts_v_blocks_accordion_tone" DEFAULT 'none',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_text_columns_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_file_id" integer,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_text_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_file_id" integer,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__posts_v_blocks_text_layout" DEFAULT 'sideHeading',
  	"label" varchar,
  	"heading" varchar,
  	"badge" varchar,
  	"tone" "enum__posts_v_blocks_text_tone" DEFAULT 'none',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"projects_id" integer
  );
  
  ALTER TABLE "pages_blocks_statement" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_text_columns_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_text_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_media_text_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_accordion_items_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_feature_grid_items" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_link_list_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_gallery" ADD COLUMN "label_link_file_id" integer;
  ALTER TABLE "pages_blocks_collection_feed" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_call_to_action_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_pricing_plans" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_event_card" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "pages_blocks_project_reveal" ADD COLUMN "label_link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_text_columns_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_text_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_media_text_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_accordion_items_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_feature_grid_items" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_link_list_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_gallery" ADD COLUMN "label_link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_collection_feed" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_call_to_action_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_event_card" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_pages_v_blocks_project_reveal" ADD COLUMN "label_link_file_id" integer;
  ALTER TABLE "posts" ADD COLUMN "header_image_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_header_image_id" integer;
  ALTER TABLE "projects_blocks_gallery" ADD COLUMN "label_link_file_id" integer;
  ALTER TABLE "projects_blocks_project_reveal" ADD COLUMN "label_link_file_id" integer;
  ALTER TABLE "projects_blocks_text_columns_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "projects_blocks_text_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "projects_blocks_accordion_items_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "projects_blocks_link_list_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "projects_blocks_media_text_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "projects_blocks_call_to_action_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_projects_v_blocks_gallery" ADD COLUMN "label_link_file_id" integer;
  ALTER TABLE "_projects_v_blocks_project_reveal" ADD COLUMN "label_link_file_id" integer;
  ALTER TABLE "_projects_v_blocks_text_columns_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_projects_v_blocks_text_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_projects_v_blocks_accordion_items_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_projects_v_blocks_link_list_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_projects_v_blocks_media_text_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "_projects_v_blocks_call_to_action_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "header_main_nav" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "header_menu_nav" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "header" ADD COLUMN "cta_file_id" integer;
  ALTER TABLE "footer_social_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "footer_footer_nav" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "footer_legal_links" ADD COLUMN "link_file_id" integer;
  ALTER TABLE "settings" ADD COLUMN "project_cta_link_file_id" integer;
  ALTER TABLE "settings" ADD COLUMN "project_badge_link_file_id" integer;
  ALTER TABLE "posts_blocks_gallery_images" ADD CONSTRAINT "posts_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_images" ADD CONSTRAINT "posts_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery" ADD CONSTRAINT "posts_blocks_gallery_label_link_file_id_media_id_fk" FOREIGN KEY ("label_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery" ADD CONSTRAINT "posts_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_accordion_items_links" ADD CONSTRAINT "posts_blocks_accordion_items_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_accordion_items_links" ADD CONSTRAINT "posts_blocks_accordion_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_accordion_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_accordion_items" ADD CONSTRAINT "posts_blocks_accordion_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_accordion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_accordion" ADD CONSTRAINT "posts_blocks_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_columns_links" ADD CONSTRAINT "posts_blocks_text_columns_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_columns_links" ADD CONSTRAINT "posts_blocks_text_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_text_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_columns" ADD CONSTRAINT "posts_blocks_text_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_links" ADD CONSTRAINT "posts_blocks_text_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_links" ADD CONSTRAINT "posts_blocks_text_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text" ADD CONSTRAINT "posts_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_images" ADD CONSTRAINT "_posts_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_images" ADD CONSTRAINT "_posts_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery" ADD CONSTRAINT "_posts_v_blocks_gallery_label_link_file_id_media_id_fk" FOREIGN KEY ("label_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery" ADD CONSTRAINT "_posts_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_accordion_items_links" ADD CONSTRAINT "_posts_v_blocks_accordion_items_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_accordion_items_links" ADD CONSTRAINT "_posts_v_blocks_accordion_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_accordion_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_accordion_items" ADD CONSTRAINT "_posts_v_blocks_accordion_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_accordion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_accordion" ADD CONSTRAINT "_posts_v_blocks_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_columns_links" ADD CONSTRAINT "_posts_v_blocks_text_columns_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_columns_links" ADD CONSTRAINT "_posts_v_blocks_text_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_text_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_columns" ADD CONSTRAINT "_posts_v_blocks_text_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_links" ADD CONSTRAINT "_posts_v_blocks_text_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_links" ADD CONSTRAINT "_posts_v_blocks_text_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text" ADD CONSTRAINT "_posts_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_blocks_gallery_images_order_idx" ON "posts_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_images_parent_id_idx" ON "posts_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_images_image_idx" ON "posts_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "posts_blocks_gallery_order_idx" ON "posts_blocks_gallery" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_parent_id_idx" ON "posts_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_path_idx" ON "posts_blocks_gallery" USING btree ("_path");
  CREATE INDEX "posts_blocks_gallery_label_link_label_link_file_idx" ON "posts_blocks_gallery" USING btree ("label_link_file_id");
  CREATE INDEX "posts_blocks_accordion_items_links_order_idx" ON "posts_blocks_accordion_items_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_accordion_items_links_parent_id_idx" ON "posts_blocks_accordion_items_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_accordion_items_links_link_link_file_idx" ON "posts_blocks_accordion_items_links" USING btree ("link_file_id");
  CREATE INDEX "posts_blocks_accordion_items_order_idx" ON "posts_blocks_accordion_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_accordion_items_parent_id_idx" ON "posts_blocks_accordion_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_accordion_order_idx" ON "posts_blocks_accordion" USING btree ("_order");
  CREATE INDEX "posts_blocks_accordion_parent_id_idx" ON "posts_blocks_accordion" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_accordion_path_idx" ON "posts_blocks_accordion" USING btree ("_path");
  CREATE INDEX "posts_blocks_text_columns_links_order_idx" ON "posts_blocks_text_columns_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_columns_links_parent_id_idx" ON "posts_blocks_text_columns_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_columns_links_link_link_file_idx" ON "posts_blocks_text_columns_links" USING btree ("link_file_id");
  CREATE INDEX "posts_blocks_text_columns_order_idx" ON "posts_blocks_text_columns" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_columns_parent_id_idx" ON "posts_blocks_text_columns" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_links_order_idx" ON "posts_blocks_text_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_links_parent_id_idx" ON "posts_blocks_text_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_links_link_link_file_idx" ON "posts_blocks_text_links" USING btree ("link_file_id");
  CREATE INDEX "posts_blocks_text_order_idx" ON "posts_blocks_text" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_parent_id_idx" ON "posts_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_path_idx" ON "posts_blocks_text" USING btree ("_path");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_pages_id_idx" ON "posts_rels" USING btree ("pages_id");
  CREATE INDEX "posts_rels_posts_id_idx" ON "posts_rels" USING btree ("posts_id");
  CREATE INDEX "posts_rels_projects_id_idx" ON "posts_rels" USING btree ("projects_id");
  CREATE INDEX "_posts_v_blocks_gallery_images_order_idx" ON "_posts_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_images_parent_id_idx" ON "_posts_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_images_image_idx" ON "_posts_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_gallery_order_idx" ON "_posts_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_parent_id_idx" ON "_posts_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_path_idx" ON "_posts_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_gallery_label_link_label_link_file_idx" ON "_posts_v_blocks_gallery" USING btree ("label_link_file_id");
  CREATE INDEX "_posts_v_blocks_accordion_items_links_order_idx" ON "_posts_v_blocks_accordion_items_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_accordion_items_links_parent_id_idx" ON "_posts_v_blocks_accordion_items_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_accordion_items_links_link_link_file_idx" ON "_posts_v_blocks_accordion_items_links" USING btree ("link_file_id");
  CREATE INDEX "_posts_v_blocks_accordion_items_order_idx" ON "_posts_v_blocks_accordion_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_accordion_items_parent_id_idx" ON "_posts_v_blocks_accordion_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_accordion_order_idx" ON "_posts_v_blocks_accordion" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_accordion_parent_id_idx" ON "_posts_v_blocks_accordion" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_accordion_path_idx" ON "_posts_v_blocks_accordion" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_text_columns_links_order_idx" ON "_posts_v_blocks_text_columns_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_columns_links_parent_id_idx" ON "_posts_v_blocks_text_columns_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_columns_links_link_link_file_idx" ON "_posts_v_blocks_text_columns_links" USING btree ("link_file_id");
  CREATE INDEX "_posts_v_blocks_text_columns_order_idx" ON "_posts_v_blocks_text_columns" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_columns_parent_id_idx" ON "_posts_v_blocks_text_columns" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_links_order_idx" ON "_posts_v_blocks_text_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_links_parent_id_idx" ON "_posts_v_blocks_text_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_links_link_link_file_idx" ON "_posts_v_blocks_text_links" USING btree ("link_file_id");
  CREATE INDEX "_posts_v_blocks_text_order_idx" ON "_posts_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_parent_id_idx" ON "_posts_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_path_idx" ON "_posts_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_pages_id_idx" ON "_posts_v_rels" USING btree ("pages_id");
  CREATE INDEX "_posts_v_rels_posts_id_idx" ON "_posts_v_rels" USING btree ("posts_id");
  CREATE INDEX "_posts_v_rels_projects_id_idx" ON "_posts_v_rels" USING btree ("projects_id");
  ALTER TABLE "pages_blocks_statement" ADD CONSTRAINT "pages_blocks_statement_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_columns_links" ADD CONSTRAINT "pages_blocks_text_columns_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_links" ADD CONSTRAINT "pages_blocks_text_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_text_links" ADD CONSTRAINT "pages_blocks_media_text_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_accordion_items_links" ADD CONSTRAINT "pages_blocks_accordion_items_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid_items" ADD CONSTRAINT "pages_blocks_feature_grid_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_list_links" ADD CONSTRAINT "pages_blocks_link_list_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_label_link_file_id_media_id_fk" FOREIGN KEY ("label_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_collection_feed" ADD CONSTRAINT "pages_blocks_collection_feed_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_call_to_action_links" ADD CONSTRAINT "pages_blocks_call_to_action_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_plans" ADD CONSTRAINT "pages_blocks_pricing_plans_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_card" ADD CONSTRAINT "pages_blocks_event_card_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_project_reveal" ADD CONSTRAINT "pages_blocks_project_reveal_label_link_file_id_media_id_fk" FOREIGN KEY ("label_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_statement" ADD CONSTRAINT "_pages_v_blocks_statement_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_columns_links" ADD CONSTRAINT "_pages_v_blocks_text_columns_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_links" ADD CONSTRAINT "_pages_v_blocks_text_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_text_links" ADD CONSTRAINT "_pages_v_blocks_media_text_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_accordion_items_links" ADD CONSTRAINT "_pages_v_blocks_accordion_items_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_grid_items" ADD CONSTRAINT "_pages_v_blocks_feature_grid_items_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_list_links" ADD CONSTRAINT "_pages_v_blocks_link_list_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_label_link_file_id_media_id_fk" FOREIGN KEY ("label_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_collection_feed" ADD CONSTRAINT "_pages_v_blocks_collection_feed_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_call_to_action_links" ADD CONSTRAINT "_pages_v_blocks_call_to_action_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD CONSTRAINT "_pages_v_blocks_pricing_plans_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_card" ADD CONSTRAINT "_pages_v_blocks_event_card_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_project_reveal" ADD CONSTRAINT "_pages_v_blocks_project_reveal_label_link_file_id_media_id_fk" FOREIGN KEY ("label_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_header_image_id_media_id_fk" FOREIGN KEY ("header_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_header_image_id_media_id_fk" FOREIGN KEY ("version_header_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_gallery" ADD CONSTRAINT "projects_blocks_gallery_label_link_file_id_media_id_fk" FOREIGN KEY ("label_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_project_reveal" ADD CONSTRAINT "projects_blocks_project_reveal_label_link_file_id_media_id_fk" FOREIGN KEY ("label_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_text_columns_links" ADD CONSTRAINT "projects_blocks_text_columns_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_text_links" ADD CONSTRAINT "projects_blocks_text_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_accordion_items_links" ADD CONSTRAINT "projects_blocks_accordion_items_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_link_list_links" ADD CONSTRAINT "projects_blocks_link_list_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_media_text_links" ADD CONSTRAINT "projects_blocks_media_text_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_call_to_action_links" ADD CONSTRAINT "projects_blocks_call_to_action_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_gallery" ADD CONSTRAINT "_projects_v_blocks_gallery_label_link_file_id_media_id_fk" FOREIGN KEY ("label_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_project_reveal" ADD CONSTRAINT "_projects_v_blocks_project_reveal_label_link_file_i_438ece8c_fk" FOREIGN KEY ("label_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_text_columns_links" ADD CONSTRAINT "_projects_v_blocks_text_columns_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_text_links" ADD CONSTRAINT "_projects_v_blocks_text_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_accordion_items_links" ADD CONSTRAINT "_projects_v_blocks_accordion_items_links_link_file__9327f6b5_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_link_list_links" ADD CONSTRAINT "_projects_v_blocks_link_list_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_media_text_links" ADD CONSTRAINT "_projects_v_blocks_media_text_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_call_to_action_links" ADD CONSTRAINT "_projects_v_blocks_call_to_action_links_link_file_i_8e3ec861_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_main_nav" ADD CONSTRAINT "header_main_nav_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_menu_nav" ADD CONSTRAINT "header_menu_nav_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_cta_file_id_media_id_fk" FOREIGN KEY ("cta_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_social_links" ADD CONSTRAINT "footer_social_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_footer_nav" ADD CONSTRAINT "footer_footer_nav_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_link_file_id_media_id_fk" FOREIGN KEY ("link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_project_cta_link_file_id_media_id_fk" FOREIGN KEY ("project_cta_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_project_badge_link_file_id_media_id_fk" FOREIGN KEY ("project_badge_link_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_statement_link_link_file_idx" ON "pages_blocks_statement" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_text_columns_links_link_link_file_idx" ON "pages_blocks_text_columns_links" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_text_links_link_link_file_idx" ON "pages_blocks_text_links" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_media_text_links_link_link_file_idx" ON "pages_blocks_media_text_links" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_accordion_items_links_link_link_file_idx" ON "pages_blocks_accordion_items_links" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_feature_grid_items_link_link_file_idx" ON "pages_blocks_feature_grid_items" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_link_list_links_link_link_file_idx" ON "pages_blocks_link_list_links" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_gallery_label_link_label_link_file_idx" ON "pages_blocks_gallery" USING btree ("label_link_file_id");
  CREATE INDEX "pages_blocks_collection_feed_link_link_file_idx" ON "pages_blocks_collection_feed" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_call_to_action_links_link_link_file_idx" ON "pages_blocks_call_to_action_links" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_pricing_plans_link_link_file_idx" ON "pages_blocks_pricing_plans" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_event_card_link_link_file_idx" ON "pages_blocks_event_card" USING btree ("link_file_id");
  CREATE INDEX "pages_blocks_project_reveal_label_link_label_link_file_idx" ON "pages_blocks_project_reveal" USING btree ("label_link_file_id");
  CREATE INDEX "_pages_v_blocks_statement_link_link_file_idx" ON "_pages_v_blocks_statement" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_text_columns_links_link_link_file_idx" ON "_pages_v_blocks_text_columns_links" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_text_links_link_link_file_idx" ON "_pages_v_blocks_text_links" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_media_text_links_link_link_file_idx" ON "_pages_v_blocks_media_text_links" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_accordion_items_links_link_link_file_idx" ON "_pages_v_blocks_accordion_items_links" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_feature_grid_items_link_link_file_idx" ON "_pages_v_blocks_feature_grid_items" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_link_list_links_link_link_file_idx" ON "_pages_v_blocks_link_list_links" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_gallery_label_link_label_link_file_idx" ON "_pages_v_blocks_gallery" USING btree ("label_link_file_id");
  CREATE INDEX "_pages_v_blocks_collection_feed_link_link_file_idx" ON "_pages_v_blocks_collection_feed" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_call_to_action_links_link_link_file_idx" ON "_pages_v_blocks_call_to_action_links" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_pricing_plans_link_link_file_idx" ON "_pages_v_blocks_pricing_plans" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_event_card_link_link_file_idx" ON "_pages_v_blocks_event_card" USING btree ("link_file_id");
  CREATE INDEX "_pages_v_blocks_project_reveal_label_link_label_link_fil_idx" ON "_pages_v_blocks_project_reveal" USING btree ("label_link_file_id");
  CREATE INDEX "posts_header_image_idx" ON "posts" USING btree ("header_image_id");
  CREATE INDEX "_posts_v_version_version_header_image_idx" ON "_posts_v" USING btree ("version_header_image_id");
  CREATE INDEX "projects_blocks_gallery_label_link_label_link_file_idx" ON "projects_blocks_gallery" USING btree ("label_link_file_id");
  CREATE INDEX "projects_blocks_project_reveal_label_link_label_link_fil_idx" ON "projects_blocks_project_reveal" USING btree ("label_link_file_id");
  CREATE INDEX "projects_blocks_text_columns_links_link_link_file_idx" ON "projects_blocks_text_columns_links" USING btree ("link_file_id");
  CREATE INDEX "projects_blocks_text_links_link_link_file_idx" ON "projects_blocks_text_links" USING btree ("link_file_id");
  CREATE INDEX "projects_blocks_accordion_items_links_link_link_file_idx" ON "projects_blocks_accordion_items_links" USING btree ("link_file_id");
  CREATE INDEX "projects_blocks_link_list_links_link_link_file_idx" ON "projects_blocks_link_list_links" USING btree ("link_file_id");
  CREATE INDEX "projects_blocks_media_text_links_link_link_file_idx" ON "projects_blocks_media_text_links" USING btree ("link_file_id");
  CREATE INDEX "projects_blocks_call_to_action_links_link_link_file_idx" ON "projects_blocks_call_to_action_links" USING btree ("link_file_id");
  CREATE INDEX "_projects_v_blocks_gallery_label_link_label_link_file_idx" ON "_projects_v_blocks_gallery" USING btree ("label_link_file_id");
  CREATE INDEX "_projects_v_blocks_project_reveal_label_link_label_link__idx" ON "_projects_v_blocks_project_reveal" USING btree ("label_link_file_id");
  CREATE INDEX "_projects_v_blocks_text_columns_links_link_link_file_idx" ON "_projects_v_blocks_text_columns_links" USING btree ("link_file_id");
  CREATE INDEX "_projects_v_blocks_text_links_link_link_file_idx" ON "_projects_v_blocks_text_links" USING btree ("link_file_id");
  CREATE INDEX "_projects_v_blocks_accordion_items_links_link_link_file_idx" ON "_projects_v_blocks_accordion_items_links" USING btree ("link_file_id");
  CREATE INDEX "_projects_v_blocks_link_list_links_link_link_file_idx" ON "_projects_v_blocks_link_list_links" USING btree ("link_file_id");
  CREATE INDEX "_projects_v_blocks_media_text_links_link_link_file_idx" ON "_projects_v_blocks_media_text_links" USING btree ("link_file_id");
  CREATE INDEX "_projects_v_blocks_call_to_action_links_link_link_file_idx" ON "_projects_v_blocks_call_to_action_links" USING btree ("link_file_id");
  CREATE INDEX "header_main_nav_link_link_file_idx" ON "header_main_nav" USING btree ("link_file_id");
  CREATE INDEX "header_menu_nav_link_link_file_idx" ON "header_menu_nav" USING btree ("link_file_id");
  CREATE INDEX "header_cta_cta_file_idx" ON "header" USING btree ("cta_file_id");
  CREATE INDEX "footer_social_links_link_link_file_idx" ON "footer_social_links" USING btree ("link_file_id");
  CREATE INDEX "footer_footer_nav_link_link_file_idx" ON "footer_footer_nav" USING btree ("link_file_id");
  CREATE INDEX "footer_legal_links_link_link_file_idx" ON "footer_legal_links" USING btree ("link_file_id");
  CREATE INDEX "settings_project_cta_link_project_cta_link_file_idx" ON "settings" USING btree ("project_cta_link_file_id");
  CREATE INDEX "settings_project_badge_link_project_badge_link_file_idx" ON "settings" USING btree ("project_badge_link_file_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_accordion_items_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_accordion_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_accordion" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_text_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_text_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_text_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_accordion_items_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_accordion_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_accordion" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_text_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_text_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_text_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "posts_blocks_gallery_images" CASCADE;
  DROP TABLE "posts_blocks_gallery" CASCADE;
  DROP TABLE "posts_blocks_accordion_items_links" CASCADE;
  DROP TABLE "posts_blocks_accordion_items" CASCADE;
  DROP TABLE "posts_blocks_accordion" CASCADE;
  DROP TABLE "posts_blocks_text_columns_links" CASCADE;
  DROP TABLE "posts_blocks_text_columns" CASCADE;
  DROP TABLE "posts_blocks_text_links" CASCADE;
  DROP TABLE "posts_blocks_text" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery" CASCADE;
  DROP TABLE "_posts_v_blocks_accordion_items_links" CASCADE;
  DROP TABLE "_posts_v_blocks_accordion_items" CASCADE;
  DROP TABLE "_posts_v_blocks_accordion" CASCADE;
  DROP TABLE "_posts_v_blocks_text_columns_links" CASCADE;
  DROP TABLE "_posts_v_blocks_text_columns" CASCADE;
  DROP TABLE "_posts_v_blocks_text_links" CASCADE;
  DROP TABLE "_posts_v_blocks_text" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  ALTER TABLE "pages_blocks_statement" DROP CONSTRAINT "pages_blocks_statement_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_text_columns_links" DROP CONSTRAINT "pages_blocks_text_columns_links_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_text_links" DROP CONSTRAINT "pages_blocks_text_links_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_media_text_links" DROP CONSTRAINT "pages_blocks_media_text_links_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_accordion_items_links" DROP CONSTRAINT "pages_blocks_accordion_items_links_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_feature_grid_items" DROP CONSTRAINT "pages_blocks_feature_grid_items_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_link_list_links" DROP CONSTRAINT "pages_blocks_link_list_links_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_gallery" DROP CONSTRAINT "pages_blocks_gallery_label_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_collection_feed" DROP CONSTRAINT "pages_blocks_collection_feed_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_call_to_action_links" DROP CONSTRAINT "pages_blocks_call_to_action_links_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_pricing_plans" DROP CONSTRAINT "pages_blocks_pricing_plans_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_event_card" DROP CONSTRAINT "pages_blocks_event_card_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_project_reveal" DROP CONSTRAINT "pages_blocks_project_reveal_label_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_statement" DROP CONSTRAINT "_pages_v_blocks_statement_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_text_columns_links" DROP CONSTRAINT "_pages_v_blocks_text_columns_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_text_links" DROP CONSTRAINT "_pages_v_blocks_text_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_media_text_links" DROP CONSTRAINT "_pages_v_blocks_media_text_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_accordion_items_links" DROP CONSTRAINT "_pages_v_blocks_accordion_items_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_feature_grid_items" DROP CONSTRAINT "_pages_v_blocks_feature_grid_items_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_link_list_links" DROP CONSTRAINT "_pages_v_blocks_link_list_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_gallery" DROP CONSTRAINT "_pages_v_blocks_gallery_label_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_collection_feed" DROP CONSTRAINT "_pages_v_blocks_collection_feed_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_call_to_action_links" DROP CONSTRAINT "_pages_v_blocks_call_to_action_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_pricing_plans" DROP CONSTRAINT "_pages_v_blocks_pricing_plans_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_event_card" DROP CONSTRAINT "_pages_v_blocks_event_card_link_file_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_project_reveal" DROP CONSTRAINT "_pages_v_blocks_project_reveal_label_link_file_id_media_id_fk";
  
  ALTER TABLE "posts" DROP CONSTRAINT "posts_header_image_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_header_image_id_media_id_fk";
  
  ALTER TABLE "projects_blocks_gallery" DROP CONSTRAINT "projects_blocks_gallery_label_link_file_id_media_id_fk";
  
  ALTER TABLE "projects_blocks_project_reveal" DROP CONSTRAINT "projects_blocks_project_reveal_label_link_file_id_media_id_fk";
  
  ALTER TABLE "projects_blocks_text_columns_links" DROP CONSTRAINT "projects_blocks_text_columns_links_link_file_id_media_id_fk";
  
  ALTER TABLE "projects_blocks_text_links" DROP CONSTRAINT "projects_blocks_text_links_link_file_id_media_id_fk";
  
  ALTER TABLE "projects_blocks_accordion_items_links" DROP CONSTRAINT "projects_blocks_accordion_items_links_link_file_id_media_id_fk";
  
  ALTER TABLE "projects_blocks_link_list_links" DROP CONSTRAINT "projects_blocks_link_list_links_link_file_id_media_id_fk";
  
  ALTER TABLE "projects_blocks_media_text_links" DROP CONSTRAINT "projects_blocks_media_text_links_link_file_id_media_id_fk";
  
  ALTER TABLE "projects_blocks_call_to_action_links" DROP CONSTRAINT "projects_blocks_call_to_action_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_projects_v_blocks_gallery" DROP CONSTRAINT "_projects_v_blocks_gallery_label_link_file_id_media_id_fk";
  
  ALTER TABLE "_projects_v_blocks_project_reveal" DROP CONSTRAINT "_projects_v_blocks_project_reveal_label_link_file_i_438ece8c_fk";
  
  ALTER TABLE "_projects_v_blocks_text_columns_links" DROP CONSTRAINT "_projects_v_blocks_text_columns_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_projects_v_blocks_text_links" DROP CONSTRAINT "_projects_v_blocks_text_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_projects_v_blocks_accordion_items_links" DROP CONSTRAINT "_projects_v_blocks_accordion_items_links_link_file__9327f6b5_fk";
  
  ALTER TABLE "_projects_v_blocks_link_list_links" DROP CONSTRAINT "_projects_v_blocks_link_list_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_projects_v_blocks_media_text_links" DROP CONSTRAINT "_projects_v_blocks_media_text_links_link_file_id_media_id_fk";
  
  ALTER TABLE "_projects_v_blocks_call_to_action_links" DROP CONSTRAINT "_projects_v_blocks_call_to_action_links_link_file_i_8e3ec861_fk";
  
  ALTER TABLE "header_main_nav" DROP CONSTRAINT "header_main_nav_link_file_id_media_id_fk";
  
  ALTER TABLE "header_menu_nav" DROP CONSTRAINT "header_menu_nav_link_file_id_media_id_fk";
  
  ALTER TABLE "header" DROP CONSTRAINT "header_cta_file_id_media_id_fk";
  
  ALTER TABLE "footer_social_links" DROP CONSTRAINT "footer_social_links_link_file_id_media_id_fk";
  
  ALTER TABLE "footer_footer_nav" DROP CONSTRAINT "footer_footer_nav_link_file_id_media_id_fk";
  
  ALTER TABLE "footer_legal_links" DROP CONSTRAINT "footer_legal_links_link_file_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_project_cta_link_file_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_project_badge_link_file_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_statement" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_statement" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_statement_link_type";
  CREATE TYPE "public"."enum_pages_blocks_statement_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_statement" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_statement_link_type";
  ALTER TABLE "pages_blocks_statement" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_statement_link_type" USING "link_type"::"public"."enum_pages_blocks_statement_link_type";
  ALTER TABLE "pages_blocks_text_columns_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_text_columns_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_text_columns_links_link_type";
  CREATE TYPE "public"."enum_pages_blocks_text_columns_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_text_columns_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_text_columns_links_link_type";
  ALTER TABLE "pages_blocks_text_columns_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_text_columns_links_link_type" USING "link_type"::"public"."enum_pages_blocks_text_columns_links_link_type";
  ALTER TABLE "pages_blocks_text_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_text_links_link_type";
  CREATE TYPE "public"."enum_pages_blocks_text_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_text_links_link_type";
  ALTER TABLE "pages_blocks_text_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_text_links_link_type" USING "link_type"::"public"."enum_pages_blocks_text_links_link_type";
  ALTER TABLE "pages_blocks_media_text_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_media_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_media_text_links_link_type";
  CREATE TYPE "public"."enum_pages_blocks_media_text_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_media_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_media_text_links_link_type";
  ALTER TABLE "pages_blocks_media_text_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_media_text_links_link_type" USING "link_type"::"public"."enum_pages_blocks_media_text_links_link_type";
  ALTER TABLE "pages_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_accordion_items_links_link_type";
  CREATE TYPE "public"."enum_pages_blocks_accordion_items_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_accordion_items_links_link_type";
  ALTER TABLE "pages_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_accordion_items_links_link_type" USING "link_type"::"public"."enum_pages_blocks_accordion_items_links_link_type";
  ALTER TABLE "pages_blocks_feature_grid_items" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_feature_grid_items" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_feature_grid_items_link_type";
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_items_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_feature_grid_items" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_feature_grid_items_link_type";
  ALTER TABLE "pages_blocks_feature_grid_items" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_feature_grid_items_link_type" USING "link_type"::"public"."enum_pages_blocks_feature_grid_items_link_type";
  ALTER TABLE "pages_blocks_link_list_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_link_list_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_link_list_links_link_type";
  CREATE TYPE "public"."enum_pages_blocks_link_list_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_link_list_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_link_list_links_link_type";
  ALTER TABLE "pages_blocks_link_list_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_link_list_links_link_type" USING "link_type"::"public"."enum_pages_blocks_link_list_links_link_type";
  ALTER TABLE "pages_blocks_gallery" ALTER COLUMN "label_link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_gallery" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_gallery_label_link_type";
  CREATE TYPE "public"."enum_pages_blocks_gallery_label_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_gallery" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_gallery_label_link_type";
  ALTER TABLE "pages_blocks_gallery" ALTER COLUMN "label_link_type" SET DATA TYPE "public"."enum_pages_blocks_gallery_label_link_type" USING "label_link_type"::"public"."enum_pages_blocks_gallery_label_link_type";
  ALTER TABLE "pages_blocks_collection_feed" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_collection_feed" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_collection_feed_link_type";
  CREATE TYPE "public"."enum_pages_blocks_collection_feed_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_collection_feed" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_collection_feed_link_type";
  ALTER TABLE "pages_blocks_collection_feed" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_collection_feed_link_type" USING "link_type"::"public"."enum_pages_blocks_collection_feed_link_type";
  ALTER TABLE "pages_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_call_to_action_links_link_type";
  CREATE TYPE "public"."enum_pages_blocks_call_to_action_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_call_to_action_links_link_type";
  ALTER TABLE "pages_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_call_to_action_links_link_type" USING "link_type"::"public"."enum_pages_blocks_call_to_action_links_link_type";
  ALTER TABLE "pages_blocks_pricing_plans" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_pricing_plans" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_pricing_plans_link_type";
  CREATE TYPE "public"."enum_pages_blocks_pricing_plans_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_pricing_plans" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_pricing_plans_link_type";
  ALTER TABLE "pages_blocks_pricing_plans" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_pricing_plans_link_type" USING "link_type"::"public"."enum_pages_blocks_pricing_plans_link_type";
  ALTER TABLE "pages_blocks_event_card" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_event_card" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_event_card_link_type";
  CREATE TYPE "public"."enum_pages_blocks_event_card_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_event_card" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_event_card_link_type";
  ALTER TABLE "pages_blocks_event_card" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_pages_blocks_event_card_link_type" USING "link_type"::"public"."enum_pages_blocks_event_card_link_type";
  ALTER TABLE "pages_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_pages_blocks_project_reveal_label_link_type";
  CREATE TYPE "public"."enum_pages_blocks_project_reveal_label_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::"public"."enum_pages_blocks_project_reveal_label_link_type";
  ALTER TABLE "pages_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DATA TYPE "public"."enum_pages_blocks_project_reveal_label_link_type" USING "label_link_type"::"public"."enum_pages_blocks_project_reveal_label_link_type";
  ALTER TABLE "_pages_v_blocks_statement" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_statement" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_statement_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_statement_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_statement" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_statement_link_type";
  ALTER TABLE "_pages_v_blocks_statement" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_statement_link_type" USING "link_type"::"public"."enum__pages_v_blocks_statement_link_type";
  ALTER TABLE "_pages_v_blocks_text_columns_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_text_columns_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_text_columns_links_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_text_columns_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_text_columns_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_text_columns_links_link_type";
  ALTER TABLE "_pages_v_blocks_text_columns_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_text_columns_links_link_type" USING "link_type"::"public"."enum__pages_v_blocks_text_columns_links_link_type";
  ALTER TABLE "_pages_v_blocks_text_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_text_links_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_text_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_text_links_link_type";
  ALTER TABLE "_pages_v_blocks_text_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_text_links_link_type" USING "link_type"::"public"."enum__pages_v_blocks_text_links_link_type";
  ALTER TABLE "_pages_v_blocks_media_text_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_media_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_media_text_links_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_media_text_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_media_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_media_text_links_link_type";
  ALTER TABLE "_pages_v_blocks_media_text_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_media_text_links_link_type" USING "link_type"::"public"."enum__pages_v_blocks_media_text_links_link_type";
  ALTER TABLE "_pages_v_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_accordion_items_links_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_accordion_items_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_accordion_items_links_link_type";
  ALTER TABLE "_pages_v_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_accordion_items_links_link_type" USING "link_type"::"public"."enum__pages_v_blocks_accordion_items_links_link_type";
  ALTER TABLE "_pages_v_blocks_feature_grid_items" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_feature_grid_items" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_feature_grid_items_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_feature_grid_items_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_feature_grid_items" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_feature_grid_items_link_type";
  ALTER TABLE "_pages_v_blocks_feature_grid_items" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_feature_grid_items_link_type" USING "link_type"::"public"."enum__pages_v_blocks_feature_grid_items_link_type";
  ALTER TABLE "_pages_v_blocks_link_list_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_link_list_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_link_list_links_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_link_list_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_link_list_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_link_list_links_link_type";
  ALTER TABLE "_pages_v_blocks_link_list_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_link_list_links_link_type" USING "link_type"::"public"."enum__pages_v_blocks_link_list_links_link_type";
  ALTER TABLE "_pages_v_blocks_gallery" ALTER COLUMN "label_link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_gallery" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_gallery_label_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_label_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_gallery" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_gallery_label_link_type";
  ALTER TABLE "_pages_v_blocks_gallery" ALTER COLUMN "label_link_type" SET DATA TYPE "public"."enum__pages_v_blocks_gallery_label_link_type" USING "label_link_type"::"public"."enum__pages_v_blocks_gallery_label_link_type";
  ALTER TABLE "_pages_v_blocks_collection_feed" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_collection_feed" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_collection_feed_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_collection_feed_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_collection_feed" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_collection_feed_link_type";
  ALTER TABLE "_pages_v_blocks_collection_feed" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_collection_feed_link_type" USING "link_type"::"public"."enum__pages_v_blocks_collection_feed_link_type";
  ALTER TABLE "_pages_v_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_call_to_action_links_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_call_to_action_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_call_to_action_links_link_type";
  ALTER TABLE "_pages_v_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_call_to_action_links_link_type" USING "link_type"::"public"."enum__pages_v_blocks_call_to_action_links_link_type";
  ALTER TABLE "_pages_v_blocks_pricing_plans" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_pricing_plans_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_plans_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_pricing_plans" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_pricing_plans_link_type";
  ALTER TABLE "_pages_v_blocks_pricing_plans" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_pricing_plans_link_type" USING "link_type"::"public"."enum__pages_v_blocks_pricing_plans_link_type";
  ALTER TABLE "_pages_v_blocks_event_card" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_event_card" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_event_card_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_event_card_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_event_card" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_event_card_link_type";
  ALTER TABLE "_pages_v_blocks_event_card" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__pages_v_blocks_event_card_link_type" USING "link_type"::"public"."enum__pages_v_blocks_event_card_link_type";
  ALTER TABLE "_pages_v_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__pages_v_blocks_project_reveal_label_link_type";
  CREATE TYPE "public"."enum__pages_v_blocks_project_reveal_label_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_pages_v_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::"public"."enum__pages_v_blocks_project_reveal_label_link_type";
  ALTER TABLE "_pages_v_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DATA TYPE "public"."enum__pages_v_blocks_project_reveal_label_link_type" USING "label_link_type"::"public"."enum__pages_v_blocks_project_reveal_label_link_type";
  ALTER TABLE "projects_blocks_gallery" ALTER COLUMN "label_link_type" SET DATA TYPE text;
  ALTER TABLE "projects_blocks_gallery" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_projects_blocks_gallery_label_link_type";
  CREATE TYPE "public"."enum_projects_blocks_gallery_label_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "projects_blocks_gallery" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::"public"."enum_projects_blocks_gallery_label_link_type";
  ALTER TABLE "projects_blocks_gallery" ALTER COLUMN "label_link_type" SET DATA TYPE "public"."enum_projects_blocks_gallery_label_link_type" USING "label_link_type"::"public"."enum_projects_blocks_gallery_label_link_type";
  ALTER TABLE "projects_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DATA TYPE text;
  ALTER TABLE "projects_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_projects_blocks_project_reveal_label_link_type";
  CREATE TYPE "public"."enum_projects_blocks_project_reveal_label_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "projects_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::"public"."enum_projects_blocks_project_reveal_label_link_type";
  ALTER TABLE "projects_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DATA TYPE "public"."enum_projects_blocks_project_reveal_label_link_type" USING "label_link_type"::"public"."enum_projects_blocks_project_reveal_label_link_type";
  ALTER TABLE "projects_blocks_text_columns_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "projects_blocks_text_columns_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_projects_blocks_text_columns_links_link_type";
  CREATE TYPE "public"."enum_projects_blocks_text_columns_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "projects_blocks_text_columns_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_projects_blocks_text_columns_links_link_type";
  ALTER TABLE "projects_blocks_text_columns_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_projects_blocks_text_columns_links_link_type" USING "link_type"::"public"."enum_projects_blocks_text_columns_links_link_type";
  ALTER TABLE "projects_blocks_text_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "projects_blocks_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_projects_blocks_text_links_link_type";
  CREATE TYPE "public"."enum_projects_blocks_text_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "projects_blocks_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_projects_blocks_text_links_link_type";
  ALTER TABLE "projects_blocks_text_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_projects_blocks_text_links_link_type" USING "link_type"::"public"."enum_projects_blocks_text_links_link_type";
  ALTER TABLE "projects_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "projects_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_projects_blocks_accordion_items_links_link_type";
  CREATE TYPE "public"."enum_projects_blocks_accordion_items_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "projects_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_projects_blocks_accordion_items_links_link_type";
  ALTER TABLE "projects_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_projects_blocks_accordion_items_links_link_type" USING "link_type"::"public"."enum_projects_blocks_accordion_items_links_link_type";
  ALTER TABLE "projects_blocks_link_list_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "projects_blocks_link_list_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_projects_blocks_link_list_links_link_type";
  CREATE TYPE "public"."enum_projects_blocks_link_list_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "projects_blocks_link_list_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_projects_blocks_link_list_links_link_type";
  ALTER TABLE "projects_blocks_link_list_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_projects_blocks_link_list_links_link_type" USING "link_type"::"public"."enum_projects_blocks_link_list_links_link_type";
  ALTER TABLE "projects_blocks_media_text_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "projects_blocks_media_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_projects_blocks_media_text_links_link_type";
  CREATE TYPE "public"."enum_projects_blocks_media_text_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "projects_blocks_media_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_projects_blocks_media_text_links_link_type";
  ALTER TABLE "projects_blocks_media_text_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_projects_blocks_media_text_links_link_type" USING "link_type"::"public"."enum_projects_blocks_media_text_links_link_type";
  ALTER TABLE "projects_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "projects_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_projects_blocks_call_to_action_links_link_type";
  CREATE TYPE "public"."enum_projects_blocks_call_to_action_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "projects_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_projects_blocks_call_to_action_links_link_type";
  ALTER TABLE "projects_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_projects_blocks_call_to_action_links_link_type" USING "link_type"::"public"."enum_projects_blocks_call_to_action_links_link_type";
  ALTER TABLE "_projects_v_blocks_gallery" ALTER COLUMN "label_link_type" SET DATA TYPE text;
  ALTER TABLE "_projects_v_blocks_gallery" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__projects_v_blocks_gallery_label_link_type";
  CREATE TYPE "public"."enum__projects_v_blocks_gallery_label_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_projects_v_blocks_gallery" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::"public"."enum__projects_v_blocks_gallery_label_link_type";
  ALTER TABLE "_projects_v_blocks_gallery" ALTER COLUMN "label_link_type" SET DATA TYPE "public"."enum__projects_v_blocks_gallery_label_link_type" USING "label_link_type"::"public"."enum__projects_v_blocks_gallery_label_link_type";
  ALTER TABLE "_projects_v_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DATA TYPE text;
  ALTER TABLE "_projects_v_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__projects_v_blocks_project_reveal_label_link_type";
  CREATE TYPE "public"."enum__projects_v_blocks_project_reveal_label_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_projects_v_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DEFAULT 'reference'::"public"."enum__projects_v_blocks_project_reveal_label_link_type";
  ALTER TABLE "_projects_v_blocks_project_reveal" ALTER COLUMN "label_link_type" SET DATA TYPE "public"."enum__projects_v_blocks_project_reveal_label_link_type" USING "label_link_type"::"public"."enum__projects_v_blocks_project_reveal_label_link_type";
  ALTER TABLE "_projects_v_blocks_text_columns_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_projects_v_blocks_text_columns_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__projects_v_blocks_text_columns_links_link_type";
  CREATE TYPE "public"."enum__projects_v_blocks_text_columns_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_projects_v_blocks_text_columns_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__projects_v_blocks_text_columns_links_link_type";
  ALTER TABLE "_projects_v_blocks_text_columns_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__projects_v_blocks_text_columns_links_link_type" USING "link_type"::"public"."enum__projects_v_blocks_text_columns_links_link_type";
  ALTER TABLE "_projects_v_blocks_text_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_projects_v_blocks_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__projects_v_blocks_text_links_link_type";
  CREATE TYPE "public"."enum__projects_v_blocks_text_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_projects_v_blocks_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__projects_v_blocks_text_links_link_type";
  ALTER TABLE "_projects_v_blocks_text_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__projects_v_blocks_text_links_link_type" USING "link_type"::"public"."enum__projects_v_blocks_text_links_link_type";
  ALTER TABLE "_projects_v_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_projects_v_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__projects_v_blocks_accordion_items_links_link_type";
  CREATE TYPE "public"."enum__projects_v_blocks_accordion_items_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_projects_v_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__projects_v_blocks_accordion_items_links_link_type";
  ALTER TABLE "_projects_v_blocks_accordion_items_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__projects_v_blocks_accordion_items_links_link_type" USING "link_type"::"public"."enum__projects_v_blocks_accordion_items_links_link_type";
  ALTER TABLE "_projects_v_blocks_link_list_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_projects_v_blocks_link_list_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__projects_v_blocks_link_list_links_link_type";
  CREATE TYPE "public"."enum__projects_v_blocks_link_list_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_projects_v_blocks_link_list_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__projects_v_blocks_link_list_links_link_type";
  ALTER TABLE "_projects_v_blocks_link_list_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__projects_v_blocks_link_list_links_link_type" USING "link_type"::"public"."enum__projects_v_blocks_link_list_links_link_type";
  ALTER TABLE "_projects_v_blocks_media_text_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_projects_v_blocks_media_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__projects_v_blocks_media_text_links_link_type";
  CREATE TYPE "public"."enum__projects_v_blocks_media_text_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_projects_v_blocks_media_text_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__projects_v_blocks_media_text_links_link_type";
  ALTER TABLE "_projects_v_blocks_media_text_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__projects_v_blocks_media_text_links_link_type" USING "link_type"::"public"."enum__projects_v_blocks_media_text_links_link_type";
  ALTER TABLE "_projects_v_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "_projects_v_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum__projects_v_blocks_call_to_action_links_link_type";
  CREATE TYPE "public"."enum__projects_v_blocks_call_to_action_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "_projects_v_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum__projects_v_blocks_call_to_action_links_link_type";
  ALTER TABLE "_projects_v_blocks_call_to_action_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum__projects_v_blocks_call_to_action_links_link_type" USING "link_type"::"public"."enum__projects_v_blocks_call_to_action_links_link_type";
  ALTER TABLE "header_main_nav" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "header_main_nav" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_header_main_nav_link_type";
  CREATE TYPE "public"."enum_header_main_nav_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "header_main_nav" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_header_main_nav_link_type";
  ALTER TABLE "header_main_nav" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_header_main_nav_link_type" USING "link_type"::"public"."enum_header_main_nav_link_type";
  ALTER TABLE "header_menu_nav" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "header_menu_nav" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_header_menu_nav_link_type";
  CREATE TYPE "public"."enum_header_menu_nav_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "header_menu_nav" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_header_menu_nav_link_type";
  ALTER TABLE "header_menu_nav" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_header_menu_nav_link_type" USING "link_type"::"public"."enum_header_menu_nav_link_type";
  ALTER TABLE "header" ALTER COLUMN "cta_type" SET DATA TYPE text;
  ALTER TABLE "header" ALTER COLUMN "cta_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_header_cta_type";
  CREATE TYPE "public"."enum_header_cta_type" AS ENUM('reference', 'custom');
  ALTER TABLE "header" ALTER COLUMN "cta_type" SET DEFAULT 'reference'::"public"."enum_header_cta_type";
  ALTER TABLE "header" ALTER COLUMN "cta_type" SET DATA TYPE "public"."enum_header_cta_type" USING "cta_type"::"public"."enum_header_cta_type";
  ALTER TABLE "footer_social_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "footer_social_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_footer_social_links_link_type";
  CREATE TYPE "public"."enum_footer_social_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "footer_social_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_footer_social_links_link_type";
  ALTER TABLE "footer_social_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_footer_social_links_link_type" USING "link_type"::"public"."enum_footer_social_links_link_type";
  ALTER TABLE "footer_footer_nav" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "footer_footer_nav" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_footer_footer_nav_link_type";
  CREATE TYPE "public"."enum_footer_footer_nav_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "footer_footer_nav" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_footer_footer_nav_link_type";
  ALTER TABLE "footer_footer_nav" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_footer_footer_nav_link_type" USING "link_type"::"public"."enum_footer_footer_nav_link_type";
  ALTER TABLE "footer_legal_links" ALTER COLUMN "link_type" SET DATA TYPE text;
  ALTER TABLE "footer_legal_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_footer_legal_links_link_type";
  CREATE TYPE "public"."enum_footer_legal_links_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "footer_legal_links" ALTER COLUMN "link_type" SET DEFAULT 'reference'::"public"."enum_footer_legal_links_link_type";
  ALTER TABLE "footer_legal_links" ALTER COLUMN "link_type" SET DATA TYPE "public"."enum_footer_legal_links_link_type" USING "link_type"::"public"."enum_footer_legal_links_link_type";
  ALTER TABLE "settings" ALTER COLUMN "project_cta_link_type" SET DATA TYPE text;
  ALTER TABLE "settings" ALTER COLUMN "project_cta_link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_settings_project_cta_link_type";
  CREATE TYPE "public"."enum_settings_project_cta_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "settings" ALTER COLUMN "project_cta_link_type" SET DEFAULT 'reference'::"public"."enum_settings_project_cta_link_type";
  ALTER TABLE "settings" ALTER COLUMN "project_cta_link_type" SET DATA TYPE "public"."enum_settings_project_cta_link_type" USING "project_cta_link_type"::"public"."enum_settings_project_cta_link_type";
  ALTER TABLE "settings" ALTER COLUMN "project_badge_link_type" SET DATA TYPE text;
  ALTER TABLE "settings" ALTER COLUMN "project_badge_link_type" SET DEFAULT 'reference'::text;
  DROP TYPE "public"."enum_settings_project_badge_link_type";
  CREATE TYPE "public"."enum_settings_project_badge_link_type" AS ENUM('reference', 'custom');
  ALTER TABLE "settings" ALTER COLUMN "project_badge_link_type" SET DEFAULT 'reference'::"public"."enum_settings_project_badge_link_type";
  ALTER TABLE "settings" ALTER COLUMN "project_badge_link_type" SET DATA TYPE "public"."enum_settings_project_badge_link_type" USING "project_badge_link_type"::"public"."enum_settings_project_badge_link_type";
  DROP INDEX "pages_blocks_statement_link_link_file_idx";
  DROP INDEX "pages_blocks_text_columns_links_link_link_file_idx";
  DROP INDEX "pages_blocks_text_links_link_link_file_idx";
  DROP INDEX "pages_blocks_media_text_links_link_link_file_idx";
  DROP INDEX "pages_blocks_accordion_items_links_link_link_file_idx";
  DROP INDEX "pages_blocks_feature_grid_items_link_link_file_idx";
  DROP INDEX "pages_blocks_link_list_links_link_link_file_idx";
  DROP INDEX "pages_blocks_gallery_label_link_label_link_file_idx";
  DROP INDEX "pages_blocks_collection_feed_link_link_file_idx";
  DROP INDEX "pages_blocks_call_to_action_links_link_link_file_idx";
  DROP INDEX "pages_blocks_pricing_plans_link_link_file_idx";
  DROP INDEX "pages_blocks_event_card_link_link_file_idx";
  DROP INDEX "pages_blocks_project_reveal_label_link_label_link_file_idx";
  DROP INDEX "_pages_v_blocks_statement_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_text_columns_links_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_text_links_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_media_text_links_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_accordion_items_links_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_feature_grid_items_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_link_list_links_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_gallery_label_link_label_link_file_idx";
  DROP INDEX "_pages_v_blocks_collection_feed_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_call_to_action_links_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_pricing_plans_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_event_card_link_link_file_idx";
  DROP INDEX "_pages_v_blocks_project_reveal_label_link_label_link_fil_idx";
  DROP INDEX "posts_header_image_idx";
  DROP INDEX "_posts_v_version_version_header_image_idx";
  DROP INDEX "projects_blocks_gallery_label_link_label_link_file_idx";
  DROP INDEX "projects_blocks_project_reveal_label_link_label_link_fil_idx";
  DROP INDEX "projects_blocks_text_columns_links_link_link_file_idx";
  DROP INDEX "projects_blocks_text_links_link_link_file_idx";
  DROP INDEX "projects_blocks_accordion_items_links_link_link_file_idx";
  DROP INDEX "projects_blocks_link_list_links_link_link_file_idx";
  DROP INDEX "projects_blocks_media_text_links_link_link_file_idx";
  DROP INDEX "projects_blocks_call_to_action_links_link_link_file_idx";
  DROP INDEX "_projects_v_blocks_gallery_label_link_label_link_file_idx";
  DROP INDEX "_projects_v_blocks_project_reveal_label_link_label_link__idx";
  DROP INDEX "_projects_v_blocks_text_columns_links_link_link_file_idx";
  DROP INDEX "_projects_v_blocks_text_links_link_link_file_idx";
  DROP INDEX "_projects_v_blocks_accordion_items_links_link_link_file_idx";
  DROP INDEX "_projects_v_blocks_link_list_links_link_link_file_idx";
  DROP INDEX "_projects_v_blocks_media_text_links_link_link_file_idx";
  DROP INDEX "_projects_v_blocks_call_to_action_links_link_link_file_idx";
  DROP INDEX "header_main_nav_link_link_file_idx";
  DROP INDEX "header_menu_nav_link_link_file_idx";
  DROP INDEX "header_cta_cta_file_idx";
  DROP INDEX "footer_social_links_link_link_file_idx";
  DROP INDEX "footer_footer_nav_link_link_file_idx";
  DROP INDEX "footer_legal_links_link_link_file_idx";
  DROP INDEX "settings_project_cta_link_project_cta_link_file_idx";
  DROP INDEX "settings_project_badge_link_project_badge_link_file_idx";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_text_columns_links" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_text_links" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_media_text_links" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_accordion_items_links" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_feature_grid_items" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_link_list_links" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_gallery" DROP COLUMN "label_link_file_id";
  ALTER TABLE "pages_blocks_collection_feed" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_call_to_action_links" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_pricing_plans" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_event_card" DROP COLUMN "link_file_id";
  ALTER TABLE "pages_blocks_project_reveal" DROP COLUMN "label_link_file_id";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_text_columns_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_text_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_media_text_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_accordion_items_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_feature_grid_items" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_link_list_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_gallery" DROP COLUMN "label_link_file_id";
  ALTER TABLE "_pages_v_blocks_collection_feed" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_call_to_action_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_pricing_plans" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_event_card" DROP COLUMN "link_file_id";
  ALTER TABLE "_pages_v_blocks_project_reveal" DROP COLUMN "label_link_file_id";
  ALTER TABLE "posts" DROP COLUMN "header_image_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_header_image_id";
  ALTER TABLE "projects_blocks_gallery" DROP COLUMN "label_link_file_id";
  ALTER TABLE "projects_blocks_project_reveal" DROP COLUMN "label_link_file_id";
  ALTER TABLE "projects_blocks_text_columns_links" DROP COLUMN "link_file_id";
  ALTER TABLE "projects_blocks_text_links" DROP COLUMN "link_file_id";
  ALTER TABLE "projects_blocks_accordion_items_links" DROP COLUMN "link_file_id";
  ALTER TABLE "projects_blocks_link_list_links" DROP COLUMN "link_file_id";
  ALTER TABLE "projects_blocks_media_text_links" DROP COLUMN "link_file_id";
  ALTER TABLE "projects_blocks_call_to_action_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_projects_v_blocks_gallery" DROP COLUMN "label_link_file_id";
  ALTER TABLE "_projects_v_blocks_project_reveal" DROP COLUMN "label_link_file_id";
  ALTER TABLE "_projects_v_blocks_text_columns_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_projects_v_blocks_text_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_projects_v_blocks_accordion_items_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_projects_v_blocks_link_list_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_projects_v_blocks_media_text_links" DROP COLUMN "link_file_id";
  ALTER TABLE "_projects_v_blocks_call_to_action_links" DROP COLUMN "link_file_id";
  ALTER TABLE "header_main_nav" DROP COLUMN "link_file_id";
  ALTER TABLE "header_menu_nav" DROP COLUMN "link_file_id";
  ALTER TABLE "header" DROP COLUMN "cta_file_id";
  ALTER TABLE "footer_social_links" DROP COLUMN "link_file_id";
  ALTER TABLE "footer_footer_nav" DROP COLUMN "link_file_id";
  ALTER TABLE "footer_legal_links" DROP COLUMN "link_file_id";
  ALTER TABLE "settings" DROP COLUMN "project_cta_link_file_id";
  ALTER TABLE "settings" DROP COLUMN "project_badge_link_file_id";
  DROP TYPE "public"."enum_posts_blocks_gallery_layout";
  DROP TYPE "public"."enum_posts_blocks_gallery_label_link_type";
  DROP TYPE "public"."enum_posts_blocks_accordion_items_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_accordion_tone";
  DROP TYPE "public"."enum_posts_blocks_text_columns_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_text_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_text_layout";
  DROP TYPE "public"."enum_posts_blocks_text_tone";
  DROP TYPE "public"."enum__posts_v_blocks_gallery_layout";
  DROP TYPE "public"."enum__posts_v_blocks_gallery_label_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_accordion_items_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_accordion_tone";
  DROP TYPE "public"."enum__posts_v_blocks_text_columns_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_text_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_text_layout";
  DROP TYPE "public"."enum__posts_v_blocks_text_tone";`)
}
