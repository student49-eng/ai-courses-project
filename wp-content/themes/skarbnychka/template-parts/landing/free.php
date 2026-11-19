<?php
/**
 * «Безкоштовно»: прямо й без застережень, вторинна кнопка реєстрації.
 * На сторінці програми передається 'age', щоб реєстрація одразу обрала вік.
 */

defined( 'ABSPATH' ) || exit;

$age = isset( $args['age'] ) ? (int) $args['age'] : 0;
?>
<section class="sk-sec sk-sec--alt" aria-labelledby="sk-free">
	<div class="sk-container">
		<div class="sk-free sk-measure">
			<h2 id="sk-free"><?php esc_html_e( 'Free of charge', 'skarbnychka' ); ?></h2>
			<p class="sk-lead"><?php esc_html_e( 'Learning is completely free: no prices, no payments, no hidden fees. Signing up is only needed to save your child’s progress and rewards.', 'skarbnychka' ); ?></p>
			<?php
			get_template_part(
				'template-parts/components/button',
				null,
				array(
					'label'   => __( 'Sign up', 'skarbnychka' ),
					'url'     => skarbnychka_register_url( $age ),
					'variant' => 'secondary',
				)
			);
			?>
		</div>
	</div>
</section>
