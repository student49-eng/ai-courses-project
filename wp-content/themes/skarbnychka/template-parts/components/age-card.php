<?php
/**
 * AgeCard — картка вибору віку. На лендингу — посилання на сторінку програми;
 * з 'name' — радіокнопка всередині картки (реєстрація, профіль).
 * Обраний вік позначається словом «Обрано» з галочкою, не лише рамкою.
 *
 * @var array $args title, text, url, action, name, value, selected, disabled.
 */

defined( 'ABSPATH' ) || exit;

$args = wp_parse_args(
	$args,
	array(
		'title'    => '',
		'text'     => '',
		'url'      => '',
		'action'   => __( 'Learn more', 'skarbnychka' ),
		'name'     => '',
		'value'    => '',
		'selected' => false,
		'disabled' => false,
	)
);

$classes = 'sk-age' . ( $args['selected'] ? ' is-selected' : '' ) . ( $args['disabled'] ? ' is-disabled' : '' );

ob_start();
?>
	<?php if ( $args['selected'] ) : ?>
		<span class="sk-age__mark"><?php echo skarbnychka_icon( 'check' ); // phpcs:ignore WordPress.Security.EscapeOutput ?><?php esc_html_e( 'Selected', 'skarbnychka' ); ?></span>
	<?php endif; ?>
	<span class="sk-age__title"><?php echo esc_html( $args['title'] ); ?></span>
	<span class="sk-age__text"><?php echo esc_html( $args['text'] ); ?></span>
	<?php if ( $args['disabled'] ) : ?>
		<span class="sk-age__go"><?php esc_html_e( 'Coming soon', 'skarbnychka' ); ?></span>
	<?php elseif ( ! $args['name'] ) : ?>
		<span class="sk-age__go"><?php echo esc_html( $args['action'] ); ?><?php echo skarbnychka_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
	<?php endif; ?>
<?php
$inner = ob_get_clean();

if ( $args['name'] ) :
	?>
	<label class="<?php echo esc_attr( $classes ); ?>">
		<input type="radio" name="<?php echo esc_attr( $args['name'] ); ?>" value="<?php echo esc_attr( $args['value'] ); ?>"<?php checked( $args['selected'] ); ?><?php disabled( $args['disabled'] ); ?>>
		<?php echo $inner; // phpcs:ignore WordPress.Security.EscapeOutput ?>
	</label>
<?php elseif ( $args['disabled'] ) : ?>
	<div class="<?php echo esc_attr( $classes ); ?>" aria-disabled="true"><?php echo $inner; // phpcs:ignore WordPress.Security.EscapeOutput ?></div>
<?php else : ?>
	<a class="<?php echo esc_attr( $classes ); ?>" href="<?php echo esc_url( $args['url'] ); ?>"><?php echo $inner; // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
<?php endif; ?>
