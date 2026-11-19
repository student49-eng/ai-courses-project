<?php
/**
 * LessonCard — урок на сторінці предмета: available, done, locked.
 * Стан — значок, слово й форма, а не лише колір. Закритий урок лишається у фокусі (aria-disabled)
 * і пояснює причину підказкою героя.
 *
 * @var array $args number, title, url, subject (ключ предмета), state (available|done|locked).
 */

defined( 'ABSPATH' ) || exit;

$args = wp_parse_args(
	$args,
	array(
		'number'  => 0,
		'title'   => '',
		'url'     => '',
		'subject' => 'read',
		'state'   => 'available',
	)
);

$states = array(
	'available' => array( 'play', 'arrow', __( 'Start', 'skarbnychka' ) ),
	'done'      => array( 'check', 'check', __( 'Done', 'skarbnychka' ) ),
	'locked'    => array( 'lock', 'lock', __( 'Locked', 'skarbnychka' ) ),
);
$state  = isset( $states[ $args['state'] ] ) ? $args['state'] : 'available';

$classes = 'sk-lesson sk-subj-' . $args['subject'] . ( 'available' === $state ? '' : ' sk-lesson--' . $state );
$hint_id = 'sk-lesson-why-' . (int) $args['number'];
?>
<a class="<?php echo esc_attr( $classes ); ?>" href="<?php echo esc_url( 'locked' === $state ? '#' . $hint_id : $args['url'] ); ?>"<?php echo 'locked' === $state ? ' aria-disabled="true" aria-describedby="' . esc_attr( $hint_id ) . '"' : ''; ?>>
	<span class="sk-lesson__disc"><?php echo skarbnychka_icon( $states[ $state ][0] ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
	<span class="sk-lesson__body">
		<?php /* translators: %d: lesson number. */ ?>
		<span class="sk-lesson__num"><?php echo esc_html( sprintf( __( 'Lesson %d', 'skarbnychka' ), $args['number'] ) ); ?></span>
		<span class="sk-lesson__title"><?php echo esc_html( $args['title'] ); ?></span>
	</span>
	<span class="sk-lesson__state"><?php echo skarbnychka_icon( $states[ $state ][1] ); // phpcs:ignore WordPress.Security.EscapeOutput ?><?php echo esc_html( $states[ $state ][2] ); ?></span>
</a>
<?php if ( 'locked' === $state ) : ?>
	<p class="sk-vh" id="<?php echo esc_attr( $hint_id ); ?>"><?php esc_html_e( 'Let’s finish the previous lesson first', 'skarbnychka' ); ?></p>
<?php endif; ?>
