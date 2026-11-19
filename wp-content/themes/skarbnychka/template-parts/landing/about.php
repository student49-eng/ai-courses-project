<?php
/**
 * «Коротко про програму»: три факти й мітки дев'яти предметів.
 */

defined( 'ABSPATH' ) || exit;

$facts = array(
	array( __( '9 subjects', 'skarbnychka' ), __( 'Reading, maths, writing, logic, the world around us, English, emotions, brain games and creativity.', 'skarbnychka' ) ),
	array( __( 'Brain games', 'skarbnychka' ), __( 'Exercises for hand coordination, rhythm and cross-body moves, shown step by step.', 'skarbnychka' ) ),
	array( __( 'At home with an adult', 'skarbnychka' ), __( 'No teacher, no timetable: you read the instructions, your child does the tasks.', 'skarbnychka' ) ),
);
?>
<section class="sk-sec sk-sec--alt" aria-labelledby="sk-about">
	<div class="sk-container">
		<h2 class="sk-sec__title" id="sk-about"><?php esc_html_e( 'The programme in brief', 'skarbnychka' ); ?></h2>
		<ul class="sk-facts">
			<?php foreach ( $facts as $fact ) : ?>
				<li class="sk-fact">
					<h3><?php echo esc_html( $fact[0] ); ?></h3>
					<p><?php echo esc_html( $fact[1] ); ?></p>
				</li>
			<?php endforeach; ?>
		</ul>
		<div class="sk-chips">
			<?php foreach ( skarbnychka_subject_names() as $key => $name ) : ?>
				<?php
				get_template_part(
					'template-parts/components/subject-tile',
					null,
					array(
						'subject' => $key,
						'name'    => $name,
						'chip'    => true,
					)
				);
				?>
			<?php endforeach; ?>
		</div>
	</div>
</section>
