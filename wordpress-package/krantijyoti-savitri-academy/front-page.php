<?php
/**
 * Front Page Template — Supports Elementor full visual editing while preserving editable defaults
 */
get_header();
$kj_lang = kj_current_lang();
?>

<main id="primary">
	<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
		<?php
		// If built with Elementor, render Elementor containers directly
		if ( defined( 'ELEMENTOR_VERSION' ) && \Elementor\Plugin::$instance->documents->get( get_the_ID() )->is_built_with_elementor() ) :
			the_content();
		else :
		?>
			<section class="kj-hero-dark">
				<div class="kj-container">
					<p class="kj-eyebrow"><?php echo 'mr' === $kj_lang ? 'लता चॅरिटेबल ट्रस्ट, पुणे' : 'Lata Charitable Trust, Pune'; ?></p>
					<h1><?php echo esc_html( get_theme_mod( 'mr' === $kj_lang ? 'kj_hero_headline_mr' : 'kj_hero_headline_en', 'Empowering Girls Through Kabaddi, Education and Opportunity.' ) ); ?></h1>
					<p style="max-width:40rem;opacity:0.88;">
						<?php echo 'mr' === $kj_lang ? 'क्रीडा, शिक्षण, शिस्त आणि समान संधीतून आत्मविश्वासपूर्ण तरुणींची घडण.' : 'Building confident young women through sports, education, discipline and equal opportunities.'; ?>
					</p>
					<div style="margin-top:1.75rem;display:flex;gap:1rem;flex-wrap:wrap;">
						<a class="kj-btn-gold" href="<?php echo esc_url( home_url( '/contact/#enquiry' ) ); ?>">
							<?php echo 'mr' === $kj_lang ? 'निवड चाचणीसाठी चौकशी करा' : 'Enquire for Selection Trials'; ?>
						</a>
					</div>
				</div>
			</section>

			<?php echo do_shortcode( '[kj_achievement_marquee]' ); ?>

			<section style="padding:4rem 0;">
				<div class="kj-container">
					<?php echo do_shortcode( '[kj_timings_grid]' ); ?>
				</div>
			</section>

			<section style="padding:3rem 0;">
				<div class="kj-container">
					<?php the_content(); ?>
				</div>
			</section>
		<?php endif; ?>
	<?php endwhile; endif; ?>
</main>

<?php get_footer(); ?>
