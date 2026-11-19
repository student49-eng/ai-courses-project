<?php
/**
 * Чекбокс (згода) або радіокнопка (вік). Кільце фокуса малюється на видимому квадраті чи колі.
 * Текст помилки для чекбокса виводиться окремо, під ним (див. Field).
 *
 * @var array $args name, value, label, radio, checked, required, disabled, error.
 */

defined( 'ABSPATH' ) || exit;

$args = wp_parse_args(
	$args,
	array(
		'name'     => '',
		'value'    => '1',
		'label'    => '',
		'radio'    => false,
		'checked'  => false,
		'required' => false,
		'disabled' => false,
		'error'    => false,
	)
);

$classes = 'sk-check' . ( $args['radio'] ? ' sk-check--radio' : '' ) . ( $args['error'] ? ' sk-check--error' : '' );
?>
<label class="<?php echo esc_attr( $classes ); ?>">
	<input type="<?php echo $args['radio'] ? 'radio' : 'checkbox'; ?>" name="<?php echo esc_attr( $args['name'] ); ?>" value="<?php echo esc_attr( $args['value'] ); ?>"<?php checked( $args['checked'] ); ?><?php disabled( $args['disabled'] ); ?><?php echo $args['required'] ? ' required' : ''; ?><?php echo $args['error'] ? ' aria-invalid="true"' : ''; ?>>
	<span class="sk-check__box"><?php echo skarbnychka_icon( $args['radio'] ? 'dot' : 'check' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
	<span><?php echo esc_html( $args['label'] ); ?></span>
</label>
