<?php
/**
 * Button — головна (золота, одна на екран), secondary, ghost, child; розміри lg і block.
 * З 'url' — посилання, без — <button>. Кнопка PDF: 'variant' => 'secondary', 'icon' => 'download', 'download' => true.
 *
 * @var array $args label, url, variant (''|secondary|ghost|child), size (''|lg), block, icon, download,
 *                  disabled, type, attrs (додаткові атрибути).
 */

defined( 'ABSPATH' ) || exit;

$args = wp_parse_args(
	$args,
	array(
		'label'    => '',
		'url'      => '',
		'variant'  => '',
		'size'     => '',
		'block'    => false,
		'icon'     => '',
		'download' => false,
		'disabled' => false,
		'type'     => 'button',
		'attrs'    => array(),
	)
);

$classes = array( 'sk-btn' );
if ( $args['variant'] ) {
	$classes[] = 'sk-btn--' . $args['variant'];
}
if ( $args['size'] ) {
	$classes[] = 'sk-btn--' . $args['size'];
}
if ( $args['block'] ) {
	$classes[] = 'sk-btn--block';
}

$attrs = $args['attrs'];
if ( $args['disabled'] ) {
	// aria-disabled, а не disabled: кнопка лишається у фокусі й може пояснити, чому недоступна.
	$attrs['aria-disabled'] = 'true';
}
if ( $args['url'] && $args['download'] ) {
	$attrs['download'] = '';
}

$attr_html = '';
foreach ( $attrs as $name => $value ) {
	$attr_html .= '' === $value ? ' ' . esc_attr( $name ) : sprintf( ' %s="%s"', esc_attr( $name ), esc_attr( $value ) );
}

$icon  = $args['icon'] ? skarbnychka_icon( $args['icon'] ) : '';
$label = '<span>' . esc_html( $args['label'] ) . '</span>';

if ( $args['url'] && ! $args['disabled'] ) {
	printf( '<a class="%s" href="%s"%s>%s%s</a>', esc_attr( implode( ' ', $classes ) ), esc_url( $args['url'] ), $attr_html, $icon, $label ); // phpcs:ignore WordPress.Security.EscapeOutput
} else {
	printf( '<button class="%s" type="%s"%s>%s%s</button>', esc_attr( implode( ' ', $classes ) ), esc_attr( $args['type'] ), $attr_html, $icon, $label ); // phpcs:ignore WordPress.Security.EscapeOutput
}
