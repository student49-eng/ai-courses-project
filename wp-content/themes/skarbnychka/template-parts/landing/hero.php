<?php
/**
 * Перший екран: підзаголовок, назва, опис, «Почати безкоштовно», ілюстрація героїв.
 * Ілюстрація — тимчасова заглушка з дизайн-системи; фінальних зайчика й черепаху ще малюють.
 */

defined( 'ABSPATH' ) || exit;
?>
<section class="sk-sec">
	<div class="sk-container sk-hero">
		<div class="sk-hero__text">
			<p class="sk-eyebrow"><?php esc_html_e( 'School readiness · ages 5–6', 'skarbnychka' ); ?></p>
			<h1 class="sk-hero__title"><?php echo esc_html( skarbnychka_brand_name() ); ?></h1>
			<p class="sk-lead sk-measure"><?php esc_html_e( 'A half-year programme for learning at home. Your child sets off with you on a treasure hunt for knowledge, helped by a bunny and a turtle.', 'skarbnychka' ); ?></p>
			<?php
			get_template_part(
				'template-parts/components/button',
				null,
				array(
					'label' => __( 'Start for free', 'skarbnychka' ),
					'url'   => skarbnychka_register_url(),
					'size'  => 'lg',
				)
			);
			?>
			<p class="sk-note"><?php esc_html_e( 'No payments and no hidden fees.', 'skarbnychka' ); ?></p>
		</div>
		<?php get_template_part( 'template-parts/landing/heroes' ); ?>
	</div>
</section>
