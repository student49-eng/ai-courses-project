<?php
/**
 * Faq — питання й відповіді на <details>/<summary>; перше питання відкрите.
 * «Плюс» декоративний: відкриття оголошує сам <details>.
 *
 * @var array $args items — масив array( 'q' => питання, 'a' => відповідь ), open_first.
 */

defined( 'ABSPATH' ) || exit;

$args = wp_parse_args(
	$args,
	array(
		'items'      => array(),
		'open_first' => true,
	)
);

if ( ! $args['items'] ) {
	return;
}
?>
<div class="sk-faq">
	<?php foreach ( array_values( $args['items'] ) as $i => $item ) : ?>
		<details class="sk-faq__item"<?php echo ( 0 === $i && $args['open_first'] ) ? ' open' : ''; ?>>
			<summary class="sk-faq__q"><span><?php echo esc_html( $item['q'] ); ?></span><span class="sk-faq__icon"><?php echo skarbnychka_icon( 'plus' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span></summary>
			<div class="sk-faq__a"><?php echo wp_kses_post( wpautop( $item['a'] ) ); ?></div>
		</details>
	<?php endforeach; ?>
</div>
