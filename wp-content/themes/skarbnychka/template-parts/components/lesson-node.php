<?php
/**
 * LessonNode — урок на мапі скарбів: done (зірка-нагорода), current (більший, «грати», герой), locked.
 * Вузли ставляться в .sk-map > .sk-route; між ними — <span class="sk-link"> (пройдений відрізок)
 * або <span class="sk-link sk-link--ahead"> (маршрут уперед).
 *
 * @var array $args title, url, subject, state (done|current|locked), guide (HTML ілюстрації героя з описом).
 */

defined( 'ABSPATH' ) || exit;

$args = wp_parse_args(
	$args,
	array(
		'title'   => '',
		'url'     => '',
		'subject' => 'read',
		'state'   => 'locked',
		'guide'   => '',
	)
);

$state   = in_array( $args['state'], array( 'done', 'current', 'locked' ), true ) ? $args['state'] : 'locked';
$classes = 'sk-node sk-node--' . $state . ' sk-subj-' . $args['subject'];
$glyphs  = array(
	'done'    => 'check',
	'current' => 'play',
	'locked'  => 'lock',
);

$attrs = '';
if ( 'current' === $state ) {
	$attrs = ' aria-current="step"';
} elseif ( 'locked' === $state ) {
	// Підказку «Спершу пройдемо попередній урок» шаблон мапи виводить один раз з id sk-map-why.
	$attrs = ' aria-disabled="true" aria-describedby="sk-map-why"';
}
?>
<a class="<?php echo esc_attr( $classes ); ?>" href="<?php echo esc_url( 'locked' === $state ? '#sk-map-why' : $args['url'] ); ?>"<?php echo $attrs; // phpcs:ignore WordPress.Security.EscapeOutput ?>>
	<?php if ( 'current' === $state && $args['guide'] ) : ?>
		<span class="sk-node__guide"><?php echo wp_kses_post( $args['guide'] ); ?></span>
	<?php endif; ?>
	<span class="sk-node__disc">
		<?php if ( 'done' === $state ) : ?>
			<span class="sk-node__reward"><?php echo skarbnychka_icon( 'star' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
		<?php endif; ?>
		<span class="sk-node__glyph" style="display:block"><?php echo skarbnychka_icon( $glyphs[ $state ] ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
	</span>
	<span class="sk-node__label"><?php echo esc_html( $args['title'] ); ?></span>
	<?php if ( 'done' === $state ) : ?>
		<span class="sk-node__state"><?php echo skarbnychka_icon( 'check' ); // phpcs:ignore WordPress.Security.EscapeOutput ?><?php esc_html_e( 'Done', 'skarbnychka' ); ?></span>
	<?php elseif ( 'current' === $state ) : ?>
		<span class="sk-node__state"><?php esc_html_e( 'Current', 'skarbnychka' ); ?></span>
	<?php else : ?>
		<span class="sk-node__state"><?php echo skarbnychka_icon( 'lock' ); // phpcs:ignore WordPress.Security.EscapeOutput ?><?php esc_html_e( 'Locked', 'skarbnychka' ); ?></span>
	<?php endif; ?>
</a>
