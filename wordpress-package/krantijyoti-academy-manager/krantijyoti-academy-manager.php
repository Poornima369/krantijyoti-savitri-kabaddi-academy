<?php
/**
 * Plugin Name: KrantiJyoti Academy Manager
 * Description: Server-side Role-Based Permissions (Admin vs Academy Editor restricted strictly to Blogs & Gallery), /academy-dashboard/ editorial workspace, Bilingual Polylang support, Daily Timings CMS, Gallery CPT, and Selection Enquiry Manager.
 * Version: 1.0.0
 * Author: Lata Charitable Trust, Pune
 * Requires at least: 6.2
 * Requires PHP: 8.0
 * Text Domain: krantijyoti-academy-manager
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class KJ_Academy_Manager {

	public function __construct() {
		register_activation_hook( __FILE__, array( $this, 'activate' ) );
		add_action( 'init', array( $this, 'register_post_types_and_rewrites' ) );
		add_action( 'admin_init', array( $this, 'enforce_editor_wp_admin_restrictions' ) );
		add_action( 'admin_menu', array( $this, 'prune_editor_admin_menus' ), 999 );
		add_filter( 'user_has_cap', array( $this, 'filter_editor_capabilities' ), 10, 4 );
		add_action( 'template_redirect', array( $this, 'render_academy_dashboard_route' ) );
		add_action( 'admin_menu', array( $this, 'register_admin_settings_page' ) );
		add_filter( 'login_redirect', array( $this, 'redirect_editor_to_dashboard' ), 10, 3 );

		add_shortcode( 'kj_timings_grid', array( $this, 'shortcode_timings_grid' ) );
		add_shortcode( 'kj_gallery_grid', array( $this, 'shortcode_gallery_grid' ) );
		add_shortcode( 'kj_enquiry_form', array( $this, 'shortcode_enquiry_form' ) );
		add_shortcode( 'kj_achievement_marquee', array( $this, 'shortcode_achievement_marquee' ) );
		add_shortcode( 'kj_donate_box', array( $this, 'shortcode_donate_box' ) );
	}

	/**
	 * Redirect Academy Editors directly to their separate /academy-dashboard/ workspace on login.
	 */
	public function redirect_editor_to_dashboard( $redirect_to, $request, $user ) {
		if ( isset( $user->roles ) && is_array( $user->roles ) && in_array( 'academy_editor', $user->roles, true ) ) {
			return home_url( '/academy-dashboard/' );
		}
		return $redirect_to;
	}

	/**
	 * Activation: create dedicated Academy Editor role with strictly Blog & Gallery permissions (no approval needed).
	 * Preserves all existing WordPress posts, media, and active plugins.
	 */
	public function activate() {
		remove_role( 'academy_editor' );
		add_role(
			'academy_editor',
			__( 'Academy Editor (Blog & Gallery Only)', 'krantijyoti-academy-manager' ),
			array(
				'read'                         => true,
				'upload_files'                 => true,
				'edit_posts'                   => true,
				'edit_others_posts'            => true,
				'edit_published_posts'         => true,
				'publish_posts'                => true,
				'delete_posts'                 => true,
				'delete_others_posts'          => true,
				'delete_published_posts'       => true,
				'edit_kj_gallery'              => true,
				'read_kj_gallery'              => true,
				'delete_kj_gallery'            => true,
				'edit_kj_galleries'            => true,
				'edit_others_kj_galleries'     => true,
				'edit_published_kj_galleries'  => true,
				'publish_kj_galleries'         => true,
				'delete_kj_galleries'          => true,
				'delete_others_kj_galleries'   => true,
				'delete_published_kj_galleries'=> true,
			)
		);

		$admin_role = get_role( 'administrator' );
		if ( $admin_role ) {
			foreach ( array( 'edit_kj_gallery', 'read_kj_gallery', 'delete_kj_gallery', 'edit_kj_galleries', 'edit_others_kj_galleries', 'edit_published_kj_galleries', 'publish_kj_galleries', 'delete_kj_galleries', 'delete_others_kj_galleries', 'delete_published_kj_galleries' ) as $cap ) {
				$admin_role->add_cap( $cap );
			}
		}

		$this->register_post_types_and_rewrites();
		flush_rewrite_rules();
	}

	public function register_post_types_and_rewrites() {
		if ( ! post_type_exists( 'kj_gallery' ) ) {
			register_post_type(
				'kj_gallery',
				array(
					'labels'          => array(
						'name'          => __( 'Academy Gallery', 'krantijyoti-academy-manager' ),
						'singular_name' => __( 'Gallery Entry', 'krantijyoti-academy-manager' ),
					),
					'public'          => true,
					'show_in_rest'    => true,
					'supports'        => array( 'title', 'editor', 'thumbnail' ),
					'capability_type' => array( 'kj_gallery', 'kj_galleries' ),
					'map_meta_cap'    => true,
					'menu_icon'       => 'dashicons-format-gallery',
				)
			);
		}

		if ( ! taxonomy_exists( 'kj_gallery_category' ) ) {
			register_taxonomy(
				'kj_gallery_category',
				'kj_gallery',
				array(
					'label'        => __( 'Gallery Categories', 'krantijyoti-academy-manager' ),
					'public'       => true,
					'hierarchical' => true,
					'show_in_rest' => true,
				)
			);
		}

		if ( ! post_type_exists( 'kj_enquiry' ) ) {
			register_post_type(
				'kj_enquiry',
				array(
					'labels'       => array(
						'name'          => __( 'Trial Enquiries', 'krantijyoti-academy-manager' ),
						'singular_name' => __( 'Trial Enquiry', 'krantijyoti-academy-manager' ),
					),
					'public'       => false,
					'show_ui'      => true,
					'supports'     => array( 'title', 'editor' ),
					'capabilities' => array(
						'edit_post'          => 'manage_options',
						'read_post'          => 'manage_options',
						'delete_post'        => 'manage_options',
						'edit_posts'         => 'manage_options',
						'edit_others_posts'  => 'manage_options',
						'publish_posts'      => 'manage_options',
						'read_private_posts' => 'manage_options',
					),
					'menu_icon'    => 'dashicons-email-alt',
				)
			);
		}

		add_rewrite_rule( '^academy-dashboard/?$', 'index.php?kj_academy_dashboard=1', 'top' );
		add_rewrite_tag( '%kj_academy_dashboard%', '1' );
	}

	/**
	 * Server-side capability filter: Academy Editors can NEVER edit pages, Elementor templates, themes, plugins, users, or site options.
	 */
	public function filter_editor_capabilities( $allcaps, $caps, $args, $user ) {
		if ( ! empty( $user->roles ) && in_array( 'academy_editor', (array) $user->roles, true ) ) {
			$denied = array(
				'edit_pages',
				'edit_others_pages',
				'publish_pages',
				'delete_pages',
				'manage_options',
				'edit_theme_options',
				'switch_themes',
				'edit_themes',
				'activate_plugins',
				'install_plugins',
				'edit_plugins',
				'edit_users',
				'list_users',
				'create_users',
				'delete_users',
				'import',
				'export',
			);
			foreach ( $denied as $cap ) {
				$allcaps[ $cap ] = false;
			}
		}
		return $allcaps;
	}

	/**
	 * Server-side wp-admin URL guard: blocks direct URL access to restricted screens with HTTP 403.
	 */
	public function enforce_editor_wp_admin_restrictions() {
		$user = wp_get_current_user();
		if ( empty( $user->roles ) || ! in_array( 'academy_editor', (array) $user->roles, true ) ) {
			return;
		}

		global $pagenow;
		$blocked_pages = array(
			'themes.php',
			'plugins.php',
			'users.php',
			'user-new.php',
			'options-general.php',
			'options-writing.php',
			'options-reading.php',
			'options-permalink.php',
			'nav-menus.php',
			'customize.php',
			'tools.php',
		);

		$post_type = isset( $_GET['post_type'] ) ? sanitize_key( wp_unslash( $_GET['post_type'] ) ) : '';
		$action    = isset( $_GET['action'] ) ? sanitize_key( wp_unslash( $_GET['action'] ) ) : '';

		if (
			in_array( $pagenow, $blocked_pages, true ) ||
			'page' === $post_type ||
			'elementor_library' === $post_type ||
			'kj_enquiry' === $post_type ||
			'elementor' === $action
		) {
			wp_die(
				esc_html__( 'Access Denied: Academy Editors have permission for Blog and Gallery management only.', 'krantijyoti-academy-manager' ),
				esc_html__( 'Forbidden', 'krantijyoti-academy-manager' ),
				array( 'response' => 403 )
			);
		}
	}

	public function prune_editor_admin_menus() {
		$user = wp_get_current_user();
		if ( empty( $user->roles ) || ! in_array( 'academy_editor', (array) $user->roles, true ) ) {
			return;
		}
		remove_menu_page( 'edit.php?post_type=page' );
		remove_menu_page( 'themes.php' );
		remove_menu_page( 'plugins.php' );
		remove_menu_page( 'users.php' );
		remove_menu_page( 'options-general.php' );
		remove_menu_page( 'tools.php' );
		remove_menu_page( 'elementor' );
		remove_menu_page( 'edit.php?post_type=elementor_library' );
	}

	/**
	 * Dedicated /academy-dashboard/ Editor & Admin Editorial Portal
	 */
	public function render_academy_dashboard_route() {
		if ( '1' !== get_query_var( 'kj_academy_dashboard' ) ) {
			return;
		}

		if ( ! is_user_logged_in() ) {
			auth_redirect();
			exit;
		}

		if ( ! current_user_can( 'edit_posts' ) ) {
			wp_die( esc_html__( 'Insufficient permissions to access Academy Dashboard.', 'krantijyoti-academy-manager' ), '', array( 'response' => 403 ) );
		}

		$notice = '';
		if ( isset( $_POST['kj_publish_article'] ) ) {
			check_admin_referer( 'kj_editor_article_action', 'kj_editor_nonce' );
			$notice = $this->handle_frontend_article_publish();
		} elseif ( isset( $_POST['kj_publish_gallery'] ) ) {
			check_admin_referer( 'kj_editor_gallery_action', 'kj_gallery_nonce' );
			$notice = $this->handle_frontend_gallery_publish();
		}

		status_header( 200 );
		nocache_headers();
		?>
		<!doctype html>
		<html lang="en">
		<head>
			<meta charset="utf-8" />
			<meta name="viewport" content="width=device-width, initial-scale=1.0" />
			<title>Academy Editorial Dashboard</title>
			<?php wp_head(); ?>
		</head>
		<body style="background:#F4EBDD;color:#242824;margin:0;padding:2rem 1rem;font-family:Plus Jakarta Sans,sans-serif;">
			<div style="max-width:1040px;margin:0 auto;">
				<header style="background:#172B26;color:#F4EBDD;padding:1.5rem 2rem;border-radius:0.75rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:2rem;">
					<div>
						<p style="margin:0;color:#C69B51;font-size:0.75rem;text-transform:uppercase;letter-spacing:0.15em;">/academy-dashboard/ · Direct Live Publishing (No Approval Needed)</p>
						<h1 style="margin:0.25rem 0 0;color:#F4EBDD;font-size:1.75rem;">KrantiJyoti Savitri Editorial Portal</h1>
					</div>
					<div style="display:flex;gap:1rem;align-items:center;">
						<?php if ( current_user_can( 'manage_options' ) ) : ?>
							<a href="<?php echo esc_url( admin_url() ); ?>" style="color:#C69B51;font-size:0.875rem;">WordPress Admin</a>
						<?php endif; ?>
						<a href="<?php echo esc_url( wp_logout_url( home_url( '/' ) ) ); ?>" style="color:#F4EBDD;font-size:0.875rem;">Log Out</a>
					</div>
				</header>

				<?php if ( $notice ) : ?>
					<div style="background:#FAF5EC;border:1px solid #C69B51;padding:1rem 1.25rem;border-radius:0.5rem;margin-bottom:1.5rem;">
						<?php echo esc_html( $notice ); ?>
					</div>
				<?php endif; ?>

				<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:2rem;">
					<section style="background:#FAF5EC;border:1px solid rgba(23,43,38,0.15);border-radius:0.75rem;padding:1.75rem;">
						<h2>Publish Bilingual Blog Article</h2>
						<form method="post" enctype="multipart/form-data">
							<?php wp_nonce_field( 'kj_editor_article_action', 'kj_editor_nonce' ); ?>
							<p><label>English Title<br><input type="text" name="title_en" required style="width:100%;padding:0.5rem;"></label></p>
							<p><label>Marathi Title (मराठी शीर्षक)<br><input type="text" name="title_mr" required style="width:100%;padding:0.5rem;"></label></p>
							<p><label>English Summary<br><textarea name="summary_en" rows="2" required style="width:100%;padding:0.5rem;"></textarea></label></p>
							<p><label>Marathi Summary<br><textarea name="summary_mr" rows="2" required style="width:100%;padding:0.5rem;"></textarea></label></p>
							<p><label>English Body<br><textarea name="body_en" rows="4" required style="width:100%;padding:0.5rem;"></textarea></label></p>
							<p><label>Marathi Body<br><textarea name="body_mr" rows="4" required style="width:100%;padding:0.5rem;"></textarea></label></p>
							<p><label>Featured Image (JPG/PNG/WebP)<br><input type="file" name="featured_image" accept=".jpg,.jpeg,.png,.webp"></label></p>
							<p><label>Status<br><select name="post_status" style="width:100%;padding:0.5rem;"><option value="publish">Publish Directly</option><option value="draft">Draft</option></select></label></p>
							<button type="submit" name="kj_publish_article" value="1" class="kj-btn-gold">Publish Bilingual Article</button>
						</form>
					</section>

					<section style="background:#FAF5EC;border:1px solid rgba(23,43,38,0.15);border-radius:0.75rem;padding:1.75rem;">
						<h2>Upload Bilingual Gallery Photo</h2>
						<form method="post" enctype="multipart/form-data">
							<?php wp_nonce_field( 'kj_editor_gallery_action', 'kj_gallery_nonce' ); ?>
							<p><label>English Title<br><input type="text" name="gal_title_en" required style="width:100%;padding:0.5rem;"></label></p>
							<p><label>Marathi Title (मराठी शीर्षक)<br><input type="text" name="gal_title_mr" required style="width:100%;padding:0.5rem;"></label></p>
							<p><label>English Description<br><textarea name="gal_desc_en" rows="2" style="width:100%;padding:0.5rem;"></textarea></label></p>
							<p><label>Marathi Description<br><textarea name="gal_desc_mr" rows="2" style="width:100%;padding:0.5rem;"></textarea></label></p>
							<p><label>Category<br><select name="gal_category" style="width:100%;padding:0.5rem;"><option value="Training">Training</option><option value="Matches">Matches</option><option value="Awards">Awards</option><option value="Events">Events</option><option value="Education">Education</option></select></label></p>
							<p><label>Photograph (JPG/PNG/WebP)<br><input type="file" name="gallery_image" accept=".jpg,.jpeg,.png,.webp" required></label></p>
							<button type="submit" name="kj_publish_gallery" value="1" class="kj-btn-gold">Save to Gallery</button>
						</form>
					</section>
				</div>
			</div>
			<?php wp_footer(); ?>
		</body>
		</html>
		<?php
		exit;
	}

	private function handle_secure_image_upload( $field_name ) {
		if ( empty( $_FILES[ $field_name ]['name'] ) ) {
			return 0;
		}
		require_once ABSPATH . 'wp-admin/includes/file.php';
		require_once ABSPATH . 'wp-admin/includes/media.php';
		require_once ABSPATH . 'wp-admin/includes/image.php';

		$allowed_mimes = array(
			'jpg|jpeg|jpe' => 'image/jpeg',
			'png'          => 'image/png',
			'webp'         => 'image/webp',
		);

		$attachment_id = media_handle_upload( $field_name, 0, array(), array( 'test_form' => false, 'mimes' => $allowed_mimes ) );
		return is_wp_error( $attachment_id ) ? 0 : (int) $attachment_id;
	}

	private function handle_frontend_article_publish() {
		$title_en   = sanitize_text_field( wp_unslash( $_POST['title_en'] ?? '' ) );
		$title_mr   = sanitize_text_field( wp_unslash( $_POST['title_mr'] ?? '' ) );
		$summary_en = sanitize_textarea_field( wp_unslash( $_POST['summary_en'] ?? '' ) );
		$summary_mr = sanitize_textarea_field( wp_unslash( $_POST['summary_mr'] ?? '' ) );
		$body_en    = wp_kses_post( wp_unslash( $_POST['body_en'] ?? '' ) );
		$body_mr    = wp_kses_post( wp_unslash( $_POST['body_mr'] ?? '' ) );
		$status     = 'draft' === ( $_POST['post_status'] ?? 'publish' ) ? 'draft' : 'publish';

		$attachment_id = $this->handle_secure_image_upload( 'featured_image' );

		$post_en_id = wp_insert_post(
			array(
				'post_type'    => 'post',
				'post_status'  => $status,
				'post_title'   => $title_en,
				'post_excerpt' => $summary_en,
				'post_content' => $body_en,
			)
		);

		$post_mr_id = wp_insert_post(
			array(
				'post_type'    => 'post',
				'post_status'  => $status,
				'post_title'   => $title_mr,
				'post_excerpt' => $summary_mr,
				'post_content' => $body_mr,
			)
		);

		if ( $attachment_id ) {
			if ( $post_en_id ) {
				set_post_thumbnail( $post_en_id, $attachment_id );
			}
			if ( $post_mr_id ) {
				set_post_thumbnail( $post_mr_id, $attachment_id );
			}
		}

		if ( function_exists( 'pll_set_post_language' ) && function_exists( 'pll_save_post_translations' ) && $post_en_id && $post_mr_id ) {
			pll_set_post_language( $post_en_id, 'en' );
			pll_set_post_language( $post_mr_id, 'mr' );
			pll_save_post_translations( array( 'en' => $post_en_id, 'mr' => $post_mr_id ) );
		}

		return __( 'Bilingual article saved and linked for English and Marathi listings.', 'krantijyoti-academy-manager' );
	}

	private function handle_frontend_gallery_publish() {
		$title_en = sanitize_text_field( wp_unslash( $_POST['gal_title_en'] ?? '' ) );
		$title_mr = sanitize_text_field( wp_unslash( $_POST['gal_title_mr'] ?? '' ) );
		$desc_en  = sanitize_textarea_field( wp_unslash( $_POST['gal_desc_en'] ?? '' ) );
		$desc_mr  = sanitize_textarea_field( wp_unslash( $_POST['gal_desc_mr'] ?? '' ) );
		$category = sanitize_text_field( wp_unslash( $_POST['gal_category'] ?? 'Training' ) );

		$attachment_id = $this->handle_secure_image_upload( 'gallery_image' );

		$id_en = wp_insert_post(
			array(
				'post_type'    => 'kj_gallery',
				'post_status'  => 'publish',
				'post_title'   => $title_en,
				'post_content' => $desc_en,
			)
		);
		$id_mr = wp_insert_post(
			array(
				'post_type'    => 'kj_gallery',
				'post_status'  => 'publish',
				'post_title'   => $title_mr,
				'post_content' => $desc_mr,
			)
		);

		foreach ( array( $id_en, $id_mr ) as $gid ) {
			if ( $gid ) {
				wp_set_object_terms( $gid, $category, 'kj_gallery_category' );
				if ( $attachment_id ) {
					set_post_thumbnail( $gid, $attachment_id );
				}
			}
		}

		if ( function_exists( 'pll_set_post_language' ) && function_exists( 'pll_save_post_translations' ) && $id_en && $id_mr ) {
			pll_set_post_language( $id_en, 'en' );
			pll_set_post_language( $id_mr, 'mr' );
			pll_save_post_translations( array( 'en' => $id_en, 'mr' => $id_mr ) );
		}

		return __( 'Gallery photograph uploaded and published in English and Marathi.', 'krantijyoti-academy-manager' );
	}

	public function register_admin_settings_page() {
		add_menu_page(
			__( 'Academy Timings & CMS', 'krantijyoti-academy-manager' ),
			__( 'Academy Settings', 'krantijyoti-academy-manager' ),
			'manage_options',
			'kj-academy-settings',
			array( $this, 'render_admin_settings_page' ),
			'dashicons-awards',
			25
		);
	}

	public function render_admin_settings_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'Unauthorized', 'krantijyoti-academy-manager' ) );
		}
		if ( isset( $_POST['kj_save_timings'] ) ) {
			check_admin_referer( 'kj_save_timings_nonce' );
			$timings = array(
				'morning_time' => sanitize_text_field( wp_unslash( $_POST['morning_time'] ?? '6:00 AM – 8:00 AM' ) ),
				'daytime_time' => sanitize_text_field( wp_unslash( $_POST['daytime_time'] ?? 'Daytime Focus' ) ),
				'evening_time' => sanitize_text_field( wp_unslash( $_POST['evening_time'] ?? '4:30 PM – 7:00 PM' ) ),
			);
			update_option( 'kj_daily_timings', $timings );
			$enquiry_email = sanitize_email( wp_unslash( $_POST['kj_enquiry_email'] ?? 'krantijyotisavitri11@gmail.com' ) );
			if ( is_email( $enquiry_email ) ) {
				update_option( 'kj_enquiry_email', $enquiry_email );
			}
			echo '<div class="updated"><p>Academy Settings & Daily Ground Routine updated.</p></div>';
		}
		$saved = get_option(
			'kj_daily_timings',
			array(
				'morning_time' => '6:00 AM – 8:00 AM',
				'daytime_time' => 'Daytime Focus',
				'evening_time' => '4:30 PM – 7:00 PM',
			)
		);
		$enquiry_email = get_option( 'kj_enquiry_email', 'krantijyotisavitri11@gmail.com' );
		?>
		<div class="wrap">
			<h1>KrantiJyoti Savitri Academy — Settings & Daily Timings</h1>
			<form method="post">
				<?php wp_nonce_field( 'kj_save_timings_nonce' ); ?>
				<table class="form-table">
					<tr><th>Enquiry Notification Email</th><td><input type="email" name="kj_enquiry_email" value="<?php echo esc_attr( $enquiry_email ); ?>" class="regular-text"></td></tr>
					<tr><th>Morning Conditioning</th><td><input type="text" name="morning_time" value="<?php echo esc_attr( $saved['morning_time'] ); ?>" class="regular-text"></td></tr>
					<tr><th>School / College</th><td><input type="text" name="daytime_time" value="<?php echo esc_attr( $saved['daytime_time'] ); ?>" class="regular-text"></td></tr>
					<tr><th>Evening Tactical Raids</th><td><input type="text" name="evening_time" value="<?php echo esc_attr( $saved['evening_time'] ); ?>" class="regular-text"></td></tr>
				</table>
				<p><button type="submit" name="kj_save_timings" value="1" class="button button-primary">Save Settings</button></p>
			</form>
		</div>
		<?php
	}

	public function shortcode_timings_grid() {
		$lang  = function_exists( 'kj_current_lang' ) ? kj_current_lang() : 'en';
		$saved = get_option(
			'kj_daily_timings',
			array(
				'morning_time' => '6:00 AM – 8:00 AM',
				'daytime_time' => 'Daytime Focus',
				'evening_time' => '4:30 PM – 7:00 PM',
			)
		);

		$cards = array(
			array(
				'time'  => $saved['morning_time'],
				'title' => 'mr' === $lang ? 'सकाळचा शारीरिक सराव व मॅट कौशल्य' : 'Morning Conditioning & Mat Skills',
				'desc'  => 'mr' === $lang ? 'सकाळचा शारीरिक व्यायाम, तंदुरुस्ती विकास आणि कबड्डी मॅट कौशल्य सराव.' : 'Morning physical conditioning, fitness development and kabaddi mat skills.',
			),
			array(
				'time'  => $saved['daytime_time'],
				'title' => 'mr' === $lang ? 'शाळा / महाविद्यालय व शैक्षणिक अभ्यास' : 'School / College & Academic Study',
				'desc'  => 'mr' === $lang ? 'शाळा, महाविद्यालयीन शिक्षण, शैक्षणिक प्रगती आणि वैयक्तिक अभ्यासासाठी समर्पित वेळ.' : 'Dedicated time for school, college, academic learning and personal study.',
			),
			array(
				'time'  => $saved['evening_time'],
				'title' => 'mr' === $lang ? 'सायंकाळचा डावपेच सराव व सामने' : 'Evening Tactical Raids & Practice Matches',
				'desc'  => 'mr' === $lang ? 'लक्ष्यकेंद्रित कबड्डी सराव, चढाई व पकडीचे डावपेच आणि सराव सामने.' : 'Focused kabaddi practice, tactical raids, match preparation and team development.',
			),
		);

		ob_start();
		echo '<div class="kj-schedule-grid">';
		foreach ( $cards as $card ) {
			echo '<div class="kj-card">';
			echo '<p style="color:#A8492D;font-size:1.5rem;font-weight:700;margin:0 0 0.5rem;">' . esc_html( $card['time'] ) . '</p>';
			echo '<h3 style="margin:0 0 0.5rem;">' . esc_html( $card['title'] ) . '</h3>';
			echo '<p style="margin:0;font-size:0.95rem;">' . esc_html( $card['desc'] ) . '</p>';
			echo '</div>';
		}
		echo '</div>';
		return ob_get_clean();
	}

	public function shortcode_gallery_grid() {
		$q = new WP_Query( array( 'post_type' => 'kj_gallery', 'posts_per_page' => 12 ) );
		ob_start();
		echo '<div class="kj-schedule-grid">';
		while ( $q->have_posts() ) {
			$q->the_post();
			echo '<article class="kj-card">';
			if ( has_post_thumbnail() ) {
				the_post_thumbnail( 'medium', array( 'style' => 'width:100%;height:auto;border-radius:0.5rem;' ) );
			}
			echo '<h3>' . esc_html( get_the_title() ) . '</h3>';
			echo '<div>' . wp_kses_post( get_the_content() ) . '</div>';
			echo '</article>';
		}
		wp_reset_postdata();
		echo '</div>';
		return ob_get_clean();
	}

	public function shortcode_enquiry_form() {
		$submitted = false;
		if ( isset( $_POST['kj_submit_enquiry'] ) ) {
			check_admin_referer( 'kj_enquiry_nonce' );
			if ( empty( $_POST['kj_hp_website'] ) ) {
				$name     = sanitize_text_field( wp_unslash( $_POST['kj_name'] ?? '' ) );
				$age      = sanitize_text_field( wp_unslash( $_POST['kj_age'] ?? '' ) );
				$district = sanitize_text_field( wp_unslash( $_POST['kj_district'] ?? '' ) );
				$phone    = sanitize_text_field( wp_unslash( $_POST['kj_phone'] ?? '' ) );
				$edu      = sanitize_text_field( wp_unslash( $_POST['kj_edu'] ?? '' ) );
				$msg      = sanitize_textarea_field( wp_unslash( $_POST['kj_message'] ?? '' ) );

				$inserted = wp_insert_post(
					array(
						'post_type'    => 'kj_enquiry',
						'post_status'  => 'private',
						'post_title'   => sprintf( '%s (%s)', $name, $district ),
						'post_content' => sprintf( "Age: %s\nPhone: %s\nEducation: %s\n\n%s", $age, $phone, $edu, $msg ),
					)
				);
				$submitted = ! is_wp_error( $inserted ) && $inserted > 0;
				if ( $submitted ) {
					$recipient = get_option( 'kj_enquiry_email', 'krantijyotisavitri11@gmail.com' );
					$email_body = sprintf(
						"New Selection Trial Enquiry (%s)\n\nName: %s\nAge: %s\nDistrict: %s\nContact: %s\nEducation: %s\n\nMessage:\n%s",
						$district,
						$name,
						$age,
						$district,
						$phone,
						$edu,
						$msg
					);
					wp_mail( $recipient, sprintf( 'Selection Trial Enquiry — %s (%s)', $name, $district ), $email_body );
				}
			}
		}

		ob_start();
		if ( $submitted ) {
			echo '<div class="kj-card"><strong>Enquiry recorded successfully.</strong> Our academy team (' . esc_html( get_option( 'kj_enquiry_email', 'krantijyotisavitri11@gmail.com' ) ) . ') will contact you.</div>';
		} else {
			?>
			<form method="post" class="kj-card" id="enquiry">
				<?php wp_nonce_field( 'kj_enquiry_nonce' ); ?>
				<input type="text" name="kj_hp_website" style="display:none" tabindex="-1" autocomplete="off">
				<p><label>Name *<br><input type="text" name="kj_name" required style="width:100%;padding:0.5rem;"></label></p>
				<p><label>Age *<br><input type="number" name="kj_age" required style="width:100%;padding:0.5rem;"></label></p>
				<p><label>District *<br><input type="text" name="kj_district" required style="width:100%;padding:0.5rem;"></label></p>
				<p><label>Contact Number *<br><input type="tel" name="kj_phone" required style="width:100%;padding:0.5rem;"></label></p>
				<p><label>Education Details *<br><input type="text" name="kj_edu" required style="width:100%;padding:0.5rem;"></label></p>
				<p><label>Message *<br><textarea name="kj_message" rows="4" required style="width:100%;padding:0.5rem;"></textarea></label></p>
				<button type="submit" name="kj_submit_enquiry" value="1" class="kj-btn-gold">Submit Selection Enquiry</button>
			</form>
			<?php
		}
		return ob_get_clean();
	}

	/**
	 * Continuous bilingual horizontal achievement stripe [kj_achievement_marquee]
	 */
	public function shortcode_achievement_marquee() {
		$lang  = function_exists( 'kj_current_lang' ) ? kj_current_lang() : 'en';
		$items = array(
			'mr' === $lang
				? '१७ वर्षांखालील राष्ट्रीय कबड्डी स्पर्धेसाठी समृद्धी झगडे आणि आरती खांडेकर यांची महाराष्ट्र संघात निवड'
				: 'Samruddhi Zhagade & Aarti Khandekar Selected for Maharashtra U-17 National Kabaddi Squad',
			'mr' === $lang
				? 'पुणे जिल्हास्तरीय शालेय कबड्डी स्पर्धा २०२६ — महाराणा प्रताप क्रीडा संघ येथे सन्मानचिन्ह गौरव'
				: 'Pune District School Kabaddi Tournament 2026 — Academy Squad Honoured at Maharana Pratap Krida Sangh',
			'mr' === $lang
				? 'मोफत कबड्डी प्रशिक्षण व शैक्षणिक पाठबळ — लता चॅरिटेबल ट्रस्ट, पुणे'
				: 'Free Kabaddi Training & Education Support — Lata Charitable Trust, Pune',
			'mr' === $lang
				? 'दोन सत्रे (सकाळी ६:००–८:०० व सायं. ४:३०–७:००) — दिवसा पूर्ण शाळा व महाविद्यालयीन शिक्षण'
				: 'Dual Sessions (6:00 AM–8:00 AM & 4:30 PM–7:00 PM) with Uninterrupted Daytime Academics',
		);

		$loop_items = array_merge( $items, $items );
		ob_start();
		echo '<div class="kj-marquee-band" role="region" aria-label="' . esc_attr( 'mr' === $lang ? 'विद्यार्थिनींचे यश व उपक्रम' : 'Student Achievements & Academy Highlights' ) . '">';
		echo '<div class="kj-marquee-track">';
		foreach ( $loop_items as $idx => $text ) {
			$aria_hidden = $idx >= count( $items ) ? ' aria-hidden="true"' : '';
			echo '<span class="kj-marquee-item"' . $aria_hidden . '><span class="kj-marquee-dot">&#9733;</span> ' . esc_html( $text ) . '</span>';
		}
		echo '</div></div>';
		return ob_get_clean();
	}

	/**
	 * Official Lata Charitable Trust Donation & UPI Box [kj_donate_box]
	 */
	public function shortcode_donate_box() {
		$lang    = function_exists( 'kj_current_lang' ) ? kj_current_lang() : 'en';
		$amounts = array( 500, 1000, 2500, 5000 );
		ob_start();
		?>
		<div class="kj-schedule-grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr));">
			<div class="kj-card">
				<p class="kj-eyebrow"><?php echo 'mr' === $lang ? 'धर्मादाय उपक्रम · लता चॅरिटेबल ट्रस्ट' : 'Charitable Initiative · Lata Charitable Trust'; ?></p>
				<h2><?php echo 'mr' === $lang ? 'एका मुलीला मैदानापर्यंत पोहोचवा' : 'Help Girls Train, Learn & Thrive'; ?></h2>
				<p><?php echo 'mr' === $lang ? 'अकॅडमीतील प्रशिक्षण मोफत आहे. तुमची देणगी प्रशिक्षण, किट, पोषण आणि शिक्षण सहाय्यासाठी वापरली जाते.' : 'Training at the academy is free. Your contribution supports kabaddi training, kits, nutrition, and educational support for girls.'; ?></p>
				<div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin:1.25rem 0;">
					<?php foreach ( $amounts as $amt ) : ?>
						<a class="kj-btn-gold" href="<?php echo esc_url( 'upi://pay?pa=bom260301335276@mahb&pn=Lata%20Charitable%20Trust&am=' . $amt . '&cu=INR' ); ?>">
							&#8377;<?php echo esc_html( number_format_i18n( $amt ) ); ?>
						</a>
					<?php endforeach; ?>
				</div>
				<p><a class="kj-btn-gold" style="background:#172B26;color:#F4EBDD;" href="https://wa.me/918421458383" target="_blank" rel="noopener noreferrer">
					<?php echo 'mr' === $lang ? 'देणगीबाबत व्हॉट्सअ‍ॅपवर बोला' : 'Connect on WhatsApp About Donating'; ?>
				</a></p>
			</div>
			<div class="kj-card">
				<h3><?php echo 'mr' === $lang ? 'देणगीचे तपशील' : 'Donation Details'; ?></h3>
				<p><strong><?php echo 'mr' === $lang ? 'नाव:' : 'Account Name:'; ?></strong> Lata Charitable Trust</p>
				<p><strong>UPI ID:</strong> bom260301335276@mahb</p>
				<p><strong><?php echo 'mr' === $lang ? 'बँक:' : 'Bank:'; ?></strong> Bank of Maharashtra</p>
				<p><strong><?php echo 'mr' === $lang ? 'खाते क्र.:' : 'Account Number:'; ?></strong> 60311892058</p>
				<p><strong>IFSC:</strong> MAHB0000131</p>
			</div>
		</div>
		<?php
		return ob_get_clean();
	}
}

new KJ_Academy_Manager();
