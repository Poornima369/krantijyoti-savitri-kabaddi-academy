<?php
/**
 * Standard Page, Single & Index Templates
 */
get_header();
?>
<main id="primary" class="kj-container" style="padding:3.5rem 1.25rem;">
	<?php
	if ( have_posts() ) :
		while ( have_posts() ) :
			the_post();
			?>
			<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
				<?php if ( ! ( defined( 'ELEMENTOR_VERSION' ) && \Elementor\Plugin::$instance->documents->get( get_the_ID() )->is_built_with_elementor() ) ) : ?>
					<h1><?php the_title(); ?></h1>
				<?php endif; ?>
				<div><?php the_content(); ?></div>
			</article>
			<?php
		endwhile;
	endif;
	?>
</main>
<?php get_footer(); ?>
