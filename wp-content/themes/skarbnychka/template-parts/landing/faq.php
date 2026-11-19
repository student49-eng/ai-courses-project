<?php
/**
 * «Питання й відповіді»: перше питання відкрите.
 */

defined( 'ABSPATH' ) || exit;

$items = array(
	array(
		'q' => __( 'Is it really free?', 'skarbnychka' ),
		'a' => __( 'Yes. Learning is completely free, with no hidden payments. After signing up, all published lessons are available without limits.', 'skarbnychka' ),
	),
	array(
		'q' => __( 'Which age is it for?', 'skarbnychka' ),
		'a' => __( 'There are two programmes: for 5- and 6-year-olds. Each lasts half a year, about 24–26 weeks.', 'skarbnychka' ),
	),
	array(
		'q' => __( 'Do we need a teacher?', 'skarbnychka' ),
		'a' => __( 'No. Your child learns at home with an adult: you read the instructions, and your child does the tasks and plays with the characters.', 'skarbnychka' ),
	),
);
?>
<section class="sk-sec" aria-labelledby="sk-faq">
	<div class="sk-container">
		<h2 class="sk-sec__title" id="sk-faq"><?php esc_html_e( 'Questions and answers', 'skarbnychka' ); ?></h2>
		<div class="sk-faq-wrap">
			<?php get_template_part( 'template-parts/components/faq', null, array( 'items' => $items ) ); ?>
		</div>
	</div>
</section>
