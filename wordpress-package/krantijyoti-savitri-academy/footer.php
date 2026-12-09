<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$kj_lang = kj_current_lang();

if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'footer' ) ) :
?>
<footer class="kj-footer">
	<div class="kj-container">
		<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:2rem;">
			<div>
				<p class="kj-eyebrow"><?php echo 'mr' === $kj_lang ? 'लता चॅरिटेबल ट्रस्ट, पुणे' : 'Lata Charitable Trust, Pune'; ?></p>
				<h3 style="color:#F4EBDD;margin:0.5rem 0;"><?php echo 'mr' === $kj_lang ? 'क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी' : "KrantiJyoti Savitri Women's Kabaddi Academy"; ?></h3>
				<p style="font-size:0.85rem;color:#C69B51;">क्रीडया शिक्षया च स्वस्थम् उज्ज्वल भविष्य ।</p>
			</div>
			<div>
				<h4 style="color:#C69B51;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.15em;">
					<?php echo 'mr' === $kj_lang ? 'पुणे पत्ता' : 'Academy Address'; ?>
				</h4>
				<p style="font-size:0.875rem;opacity:0.88;">
					<?php echo esc_html( get_theme_mod( 'kj_address', 'Plot No. 50, Vintage Vista Society, Pune-Solapur Highway, Manjri Budruk, Tal. Haveli, Dist. Pune – 412307, Maharashtra, India.' ) ); ?>
				</p>
				<p style="font-size:0.875rem;"><?php echo esc_html( get_theme_mod( 'kj_phones', '+91 84214 58383 | +91 88305 41755 | +91 70573 15815' ) ); ?></p>
				<p style="font-size:0.875rem;"><a href="mailto:<?php echo esc_attr( get_option( 'kj_enquiry_email', 'krantijyotisavitri11@gmail.com' ) ); ?>" style="color:#C69B51;"><?php echo esc_html( get_option( 'kj_enquiry_email', 'krantijyotisavitri11@gmail.com' ) ); ?></a></p>
			</div>
			<div>
				<h4 style="color:#C69B51;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.15em;">
					<?php echo 'mr' === $kj_lang ? 'प्रशासन व संपादक' : 'Editorial Portal'; ?>
				</h4>
				<p style="font-size:0.875rem;">
					<a href="<?php echo esc_url( home_url( '/academy-dashboard/' ) ); ?>" style="color:#C69B51;">
						/academy-dashboard/
					</a>
				</p>
				<p style="font-size:0.875rem;">
					<a href="https://www.instagram.com/krantijyotisavitri_kabaddi/" target="_blank" rel="noopener noreferrer" style="color:#F4EBDD;">
						Instagram @krantijyotisavitri_kabaddi
					</a>
				</p>
			</div>
		</div>
		<div style="border-top:1px solid rgba(198,155,81,0.2);margin-top:2rem;padding-top:1.25rem;display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;font-size:0.8rem;opacity:0.82;">
			<span>&copy; <?php echo esc_html( date( 'Y' ) ); ?> KrantiJyoti Savitri Women's Kabaddi Academy · Lata Charitable Trust</span>
			<span style="color:#C69B51;font-weight:600;">Designed by Poornima</span>
		</div>
	</div>
</footer>
<?php endif; ?>
<?php wp_footer(); ?>
</body>
</html>
