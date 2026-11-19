<?php
/**
 * Сторінку не знайдено.
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<div class="sk-container sk-page">
	<h1 class="sk-entry__title"><?php esc_html_e( 'Page not found', 'skarbnychka' ); ?></h1>
	<p class="sk-lead sk-measure"><?php esc_html_e( 'This page may have moved. Let’s go back to the start.', 'skarbnychka' ); ?></p>
	<?php
	get_template_part(
		'template-parts/components/button',
		null,
		array(
			'label' => __( 'Go to the home page', 'skarbnychka' ),
			'url'   => home_url( '/' ),
		)
	);
	?>
</div>
<?php
get_footer();
