<?php
/**
 * Запасний шаблон для звичайних сторінок і записів, доки немає окремих шаблонів (етапи 4–8).
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<div class="sk-container sk-page">
	<?php if ( have_posts() ) : ?>
		<?php while ( have_posts() ) : the_post(); ?>
			<article <?php post_class( 'sk-entry' ); ?>>
				<?php if ( is_singular() ) : ?>
					<h1 class="sk-entry__title"><?php the_title(); ?></h1>
				<?php else : ?>
					<h2 class="sk-entry__title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
				<?php endif; ?>
				<div class="sk-entry__content sk-measure">
					<?php is_singular() ? the_content() : the_excerpt(); ?>
				</div>
			</article>
		<?php endwhile; ?>
		<?php the_posts_pagination(); ?>
	<?php else : ?>
		<h1 class="sk-entry__title"><?php esc_html_e( 'Nothing here yet', 'skarbnychka' ); ?></h1>
	<?php endif; ?>
</div>
<?php
get_footer();
