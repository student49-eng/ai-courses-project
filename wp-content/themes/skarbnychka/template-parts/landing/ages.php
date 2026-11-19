<?php
/**
 * «Оберіть вік»: дві картки, що ведуть на сторінки програм.
 */

defined( 'ABSPATH' ) || exit;

$ages = array(
	5 => __( '5 years', 'skarbnychka' ),
	6 => __( '6 years', 'skarbnychka' ),
);
?>
<section class="sk-sec" aria-labelledby="sk-ages">
	<div class="sk-container">
		<h2 class="sk-sec__title" id="sk-ages"><?php esc_html_e( 'Choose an age', 'skarbnychka' ); ?></h2>
		<div class="sk-ages">
			<?php foreach ( $ages as $age => $title ) : ?>
				<?php
				get_template_part(
					'template-parts/components/age-card',
					null,
					array(
						'title' => $title,
						'text'  => __( 'A half-year programme: 24–26 weeks.', 'skarbnychka' ),
						'url'   => skarbnychka_program_url( $age ),
					)
				);
				?>
			<?php endforeach; ?>
		</div>
	</div>
</section>
