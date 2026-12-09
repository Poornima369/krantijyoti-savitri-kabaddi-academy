<?php
/**
 * Template Name: Daily Ground Routine (Timings)
 *
 * @package KrantiJyoti_Savitri_Academy
 */
get_header();
$kj_lang = kj_current_lang();
?>
<main id="primary">
	<section class="kj-hero-dark">
		<div class="kj-container">
			<p class="kj-eyebrow"><?php echo 'mr' === $kj_lang ? 'दैनंदिन मैदान वेळापत्रक' : 'Daily Ground Routine'; ?></p>
			<h1><?php echo 'mr' === $kj_lang ? 'प्रशिक्षण आणि अभ्यासाचा समतोल' : 'Training & Study Rhythm'; ?></h1>
			<p style="max-width:42rem;opacity:0.88;">
				<?php echo 'mr' === $kj_lang
					? 'आमचे दैनंदिन वेळापत्रक सकाळ-संध्याकाळचा सराव आणि दिवसाच्या शालेय-महाविद्यालयीन अभ्यासामध्ये उत्तम समतोल राखते.'
					: 'Our daily schedule balances high-intensity mat work with school and study commitments, helping young athletes pursue kabaddi excellence alongside their education.'; ?>
			</p>
		</div>
	</section>

	<section style="padding:4.5rem 0;background:#F4EBDD;">
		<div class="kj-container">
			<?php echo do_shortcode( '[kj_timings_grid]' ); ?>
		</div>
	</section>

	<section style="padding:4rem 0;background:#FAF5EC;">
		<div class="kj-container">
			<div style="background:#172B26;color:#F4EBDD;border:1px solid rgba(198,155,81,0.45);border-radius:0.75rem;padding:3rem;text-align:center;">
				<p class="kj-eyebrow"><?php echo 'mr' === $kj_lang ? 'खुली निवड चाचणी' : 'Open Trials'; ?></p>
				<h2 style="color:#F4EBDD;font-size:2.25rem;margin:0.5rem 0 1rem;">
					<?php echo 'mr' === $kj_lang ? 'सहभागी कोण होऊ शकते?' : 'Who Can Join?'; ?>
				</h2>
				<p style="max-width:44rem;margin:0 auto 1.75rem;opacity:0.88;">
					<?php echo 'mr' === $kj_lang
						? 'कबड्डीची आवड व कौशल्य असलेल्या आणि क्रीडा कौशल्यासोबतच शिक्षणासाठी कटिबद्ध असलेल्या महाराष्ट्रातील ग्रामीण व आर्थिकदृष्ट्या दुर्बल घटकांतील मुलींना निवड चाचण्यांबाबत चौकशी करण्यासाठी प्रोत्साहित केले जाते.'
						: 'Passionate and talented girls from rural and economically weaker backgrounds across Maharashtra who are committed to both kabaddi excellence and education are encouraged to enquire about selection trials.'; ?>
				</p>
				<a class="kj-btn-gold" href="https://krantijyotikabaddiacademy.in/contact.html#enquiry">
					<?php echo 'mr' === $kj_lang ? 'निवड चाचणीसाठी चौकशी करा' : 'Enquire for Selection Trials'; ?>
				</a>
			</div>
		</div>
	</section>
</main>
<?php get_footer(); ?>
