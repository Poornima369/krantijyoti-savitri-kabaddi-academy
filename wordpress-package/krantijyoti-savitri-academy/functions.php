<?php
/**
 * Theme Setup, Typography, Polylang & Elementor Integration
 *
 * @package KrantiJyoti_Savitri_Academy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function kj_theme_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', array( 'height' => 96, 'width' => 96, 'flex-width' => true ) );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );

	register_nav_menus(
		array(
			'primary' => __( 'Primary Header Navigation', 'krantijyoti-savitri' ),
			'footer'  => __( 'Footer Institutional Menu', 'krantijyoti-savitri' ),
		)
	);
}
add_action( 'after_setup_theme', 'kj_theme_setup' );

function kj_enqueue_assets() {
	wp_enqueue_style(
		'kj-google-fonts',
		'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
		array(),
		null
	);
	wp_enqueue_style( 'kj-theme-style', get_stylesheet_uri(), array( 'kj-google-fonts' ), '1.0.0' );
}
add_action( 'wp_enqueue_scripts', 'kj_enqueue_assets' );

/**
 * Register Elementor Theme Builder Locations when Elementor Pro is active,
 * without interfering with existing plugins.
 */
function kj_register_elementor_locations( $elementor_theme_manager ) {
	if ( is_object( $elementor_theme_manager ) && method_exists( $elementor_theme_manager, 'register_all_core_location' ) ) {
		$elementor_theme_manager->register_all_core_location();
	}
}
add_action( 'elementor/theme/register_locations', 'kj_register_elementor_locations' );

/**
 * Helper to fetch current bilingual language ('en' or 'mr') via Polylang if installed.
 */
function kj_current_lang() {
	if ( function_exists( 'pll_current_language' ) ) {
		$lang = pll_current_language( 'slug' );
		if ( 'mr' === $lang ) {
			return 'mr';
		}
	}
	return 'en';
}

/**
 * Register Academy Customizer options for editable fallback content when Elementor is not used on a page.
 */
function kj_customize_register( $wp_customize ) {
	$wp_customize->add_section(
		'kj_academy_identity',
		array(
			'title'    => __( 'Academy Identity & Contact', 'krantijyoti-savitri' ),
			'priority' => 30,
		)
	);

	$fields = array(
		'kj_hero_headline_en' => array(
			'label'   => __( 'Hero Headline (English)', 'krantijyoti-savitri' ),
			'default' => 'Empowering Girls Through Kabaddi, Education and Opportunity.',
		),
		'kj_hero_headline_mr' => array(
			'label'   => __( 'Hero Headline (Marathi)', 'krantijyoti-savitri' ),
			'default' => 'कबड्डी, शिक्षण आणि संधीच्या माध्यमातून मुलींचे सक्षमीकरण.',
		),
		'kj_address'          => array(
			'label'   => __( 'Official Address', 'krantijyoti-savitri' ),
			'default' => 'Plot No. 50, Vintage Vista Society, Pune-Solapur Highway, Manjri Budruk, Tal. Haveli, Dist. Pune – 412307, Maharashtra, India.',
		),
		'kj_phones'           => array(
			'label'   => __( 'Contact Numbers', 'krantijyoti-savitri' ),
			'default' => '+91 84214 58383 | +91 88305 41755 | +91 70573 15815',
		),
	);

	foreach ( $fields as $key => $cfg ) {
		$wp_customize->add_setting(
			$key,
			array(
				'default'           => $cfg['default'],
				'sanitize_callback' => 'sanitize_text_field',
			)
		);
		$wp_customize->add_control(
			$key,
			array(
				'label'   => $cfg['label'],
				'section' => 'kj_academy_identity',
				'type'    => 'text',
			)
		);
	}
}
add_action( 'customize_register', 'kj_customize_register' );

/**
 * Output structured OpenGraph, Twitter, theme-color, and canonical SEO tags when no standalone SEO plugin overrides them.
 */
function kj_seo_head_tags() {
	if ( defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) ) {
		return;
	}
	$lang        = kj_current_lang();
	$title       = wp_get_document_title();
	$description = 'mr' === $lang
		? 'क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी — लता चॅरिटेबल ट्रस्ट, पुणे संचलित मोफत महिला कबड्डी प्रशिक्षण आणि शिक्षण उपक्रम.'
		: "KrantiJyoti Savitri Women's Kabaddi Academy — Empowering girls through free kabaddi training, education, and discipline under Lata Charitable Trust, Pune.";
	$canonical   = is_singular() ? get_permalink() : home_url( add_query_arg( array(), $GLOBALS['wp']->request ?? '' ) );
	?>
	<meta name="theme-color" content="#172B26" />
	<meta name="description" content="<?php echo esc_attr( $description ); ?>" />
	<link rel="canonical" href="<?php echo esc_url( $canonical ); ?>" />
	<meta property="og:type" content="<?php echo is_single() ? 'article' : 'website'; ?>" />
	<meta property="og:title" content="<?php echo esc_attr( $title ); ?>" />
	<meta property="og:description" content="<?php echo esc_attr( $description ); ?>" />
	<meta property="og:url" content="<?php echo esc_url( $canonical ); ?>" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="<?php echo esc_attr( $title ); ?>" />
	<meta name="twitter:description" content="<?php echo esc_attr( $description ); ?>" />
	<?php
}
add_action( 'wp_head', 'kj_seo_head_tags', 5 );
