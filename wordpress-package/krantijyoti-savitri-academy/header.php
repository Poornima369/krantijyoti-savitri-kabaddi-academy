<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$kj_lang = kj_current_lang();
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<?php
if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'header' ) ) :
?>
<header class="kj-header">
	<div class="kj-container kj-header-inner">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="color:#F4EBDD;text-decoration:none;font-family:Cormorant Garamond,serif;font-size:1.3rem;font-weight:700;white-space:nowrap;">
			<?php echo 'mr' === $kj_lang ? 'क्रांतिज्योती सावित्री' : 'KrantiJyoti Savitri'; ?>
		</a>

		<nav aria-label="<?php esc_attr_e( 'Primary Navigation', 'krantijyoti-savitri' ); ?>">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'primary',
					'container'      => false,
					'menu_class'     => 'kj-nav',
					'fallback_cb'    => false,
				)
			);
			?>
		</nav>

		<div style="display:flex;align-items:center;gap:0.75rem;">
			<?php if ( function_exists( 'pll_the_languages' ) ) : ?>
				<div class="kj-lang-switcher" style="display:flex;gap:0.5rem;font-size:0.8rem;">
					<?php pll_the_languages( array( 'show_flags' => 0, 'show_names' => 1 ) ); ?>
				</div>
			<?php endif; ?>
			<a class="kj-btn-gold" href="<?php echo esc_url( home_url( '/donate/' ) ); ?>" style="padding:0.45rem 0.9rem;font-size:0.85rem;background:transparent;color:#C69B51;border:1px solid rgba(198,155,81,0.75);">
				<?php echo 'mr' === $kj_lang ? 'देणगी' : 'Donate'; ?>
			</a>
			<a class="kj-btn-gold" href="<?php echo esc_url( home_url( '/contact/#enquiry' ) ); ?>" style="padding:0.5rem 1rem;font-size:0.85rem;">
				<?php echo 'mr' === $kj_lang ? 'संपर्क' : 'Contact'; ?>
			</a>
		</div>
	</div>
</header>
<?php endif; ?>
