# WordPress Installation, Elementor, Bilingual Setup & Rollback Guide

## 1. Deliverables Included
1. **WordPress Theme Package**: `krantijyoti-savitri-academy.zip`
2. **Academy Manager Plugin Package**: `krantijyoti-academy-manager.zip`
*(These are packaged separately—never install a full project archive as a WordPress theme.)*

## 2. Database & Content Setup Instructions
1. Take a full backup of your WordPress database and `wp-content/` folder before uploading.
2. In WordPress Admin → **Appearance → Themes → Add New → Upload Theme**, upload `krantijyoti-savitri-academy.zip` and activate it. Existing posts, pages, and media are preserved untouched.
3. In WordPress Admin → **Plugins → Add New → Upload Plugin**, upload `krantijyoti-academy-manager.zip` and activate it.
4. Go to **Settings → Permalinks** and click **Save Changes** to flush rewrite rules so `/academy-dashboard/` is active.
5. Install/keep **Polylang** active with **English (`en`)** and **Marathi (`mr`)** configured and linked per page/post.
6. Keep **Elementor** active without replacing or disabling existing active plugins. Embed dynamic editable academy sections anywhere inside Elementor containers using:
   - `[kj_timings_grid]`
   - `[kj_gallery_grid]`
   - `[kj_enquiry_form]`

## 3. Admin & Editor Role Documentation
### Administrator (`administrator`)
- Full access to WordPress Admin (`/wp-admin/`), Elementor page builder, Pages, Menus, Themes, Plugins, Users, SEO, Trial Enquiries, Academy Settings (Daily Timings), and `/academy-dashboard/`.
- Can create Editor users under **Users → Add New** and assign the role **Academy Editor (Blog & Gallery Only)**.

### Academy Editor (`academy_editor`)
- Signs in and accesses **`/academy-dashboard/`**.
- Can create, edit, and directly publish **Blog Articles** (English + Marathi) and **Gallery Photographs** (English + Marathi) with zero admin approval wait.
- Server-side capability filters (`user_has_cap`) and `admin_init` route guards explicitly return HTTP `403 Forbidden` if an Editor attempts to access Pages, Elementor, Themes, Plugins, Menus, Users, or Settings.

## 4. Safe Rollback Procedure
1. In **Appearance → Themes**, re-activate your previous theme.
2. In **Plugins**, deactivate **KrantiJyoti Academy Manager**.
3. Your existing WordPress posts, media uploads, and database tables remain completely intact.
