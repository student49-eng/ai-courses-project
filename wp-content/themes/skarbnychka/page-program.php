<?php
/**
 * Template Name: Програма
 *
 * Сторінка програми «5 років» / «6 років» (ТЗ, розділ 7: опис, предмети, що дитина вмітиме, реєстрація).
 * Окремого макета немає — зібрано з компонентів і секцій лендингу. Опис і «що дитина вмітиме» пише
 * власниця в редакторі сторінки; вік береться зі slug української сторінки (program-5, program-6).
 */

defined( 'ABSPATH' ) || exit;

get_header();

$age   = skarbnychka_program_age();
$other = 5 === $age ? 6 : 5;

while ( have_posts() ) :
	the_post();
	?>
	<section class="sk-sec">
		<div class="sk-container sk-hero">
			<div class="sk-hero__text">
				<p class="sk-eyebrow"><?php esc_html_e( 'School readiness · half a year, 24–26 weeks', 'skarbnychka' ); ?></p>
				<h1 class="sk-hero__title sk-hero__title--page"><?php the_title(); ?></h1>
				<p class="sk-lead sk-measure"><?php esc_html_e( 'A half-year programme for learning at home. Your child sets off with you on a treasure hunt for knowledge, helped by a bunny and a turtle.', 'skarbnychka' ); ?></p>
				<?php
				get_template_part(
					'template-parts/components/button',
					null,
					array(
						'label' => __( 'Start for free', 'skarbnychka' ),
						'url'   => skarbnychka_register_url( $age ),
						'size'  => 'lg',
					)
				);
				?>
				<p class="sk-note"><?php esc_html_e( 'No payments and no hidden fees.', 'skarbnychka' ); ?></p>
			</div>
			<?php get_template_part( 'template-parts/landing/heroes' ); ?>
		</div>
	</section>

	<?php if ( '' !== trim( get_the_content() ) ) : ?>
		<section class="sk-sec sk-sec--alt">
			<div class="sk-container">
				<div class="sk-entry__content sk-measure"><?php the_content(); ?></div>
			</div>
		</section>
	<?php endif; ?>

	<section class="sk-sec" aria-labelledby="sk-subjects">
		<div class="sk-container">
			<h2 class="sk-sec__title" id="sk-subjects"><?php esc_html_e( 'Subjects', 'skarbnychka' ); ?></h2>
			<div class="sk-tiles">
				<?php
				$descriptions = skarbnychka_subject_descriptions();
				foreach ( skarbnychka_subject_names() as $key => $name ) {
					get_template_part(
						'template-parts/components/subject-tile',
						null,
						array(
							'subject' => $key,
							'name'    => $name,
							'meta'    => $descriptions[ $key ],
						)
					);
				}
				?>
			</div>
		</div>
	</section>

	<?php get_template_part( 'template-parts/landing/free', null, array( 'age' => $age ) ); ?>

	<?php if ( $age ) : ?>
		<section class="sk-sec" aria-labelledby="sk-other">
			<div class="sk-container">
				<h2 class="sk-sec__title" id="sk-other"><?php esc_html_e( 'Another programme', 'skarbnychka' ); ?></h2>
				<div class="sk-ages sk-ages--one">
					<?php
					get_template_part(
						'template-parts/components/age-card',
						null,
						array(
							'title' => 5 === $other ? __( '5 years', 'skarbnychka' ) : __( '6 years', 'skarbnychka' ),
							'text'  => __( 'A half-year programme: 24–26 weeks.', 'skarbnychka' ),
							'url'   => skarbnychka_program_url( $other ),
						)
					);
					?>
				</div>
			</div>
		</section>
	<?php endif; ?>
	<?php
endwhile;

get_footer();
