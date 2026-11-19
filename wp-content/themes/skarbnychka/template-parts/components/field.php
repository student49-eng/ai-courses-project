<?php
/**
 * Field — текстове поле з підписом, підказкою й помилкою.
 * Помилка передається не лише кольором: товща рамка, значок «!», речення під полем, aria-invalid.
 *
 * @var array $args id, name, label, type, value, hint, error, autocomplete, required, disabled.
 */

defined( 'ABSPATH' ) || exit;

$args = wp_parse_args(
	$args,
	array(
		'id'           => '',
		'name'         => '',
		'label'        => '',
		'type'         => 'text',
		'value'        => '',
		'hint'         => '',
		'error'        => '',
		'autocomplete' => '',
		'required'     => false,
		'disabled'     => false,
	)
);

$id        = $args['id'] ? $args['id'] : 'sk-' . $args['name'];
$described = $args['error'] ? $id . '-error' : ( $args['hint'] ? $id . '-hint' : '' );
?>
<div class="sk-field<?php echo $args['error'] ? ' sk-field--error' : ''; ?>">
	<label class="sk-field__label" for="<?php echo esc_attr( $id ); ?>"><?php echo esc_html( $args['label'] ); ?></label>
	<input class="sk-input" id="<?php echo esc_attr( $id ); ?>" name="<?php echo esc_attr( $args['name'] ); ?>" type="<?php echo esc_attr( $args['type'] ); ?>" value="<?php echo esc_attr( $args['value'] ); ?>"
		<?php if ( $args['autocomplete'] ) : ?> autocomplete="<?php echo esc_attr( $args['autocomplete'] ); ?>"<?php endif; ?>
		<?php if ( $described ) : ?> aria-describedby="<?php echo esc_attr( $described ); ?>"<?php endif; ?>
		<?php echo $args['error'] ? ' aria-invalid="true"' : ''; ?>
		<?php echo $args['required'] ? ' required' : ''; ?>
		<?php echo $args['disabled'] ? ' disabled' : ''; ?>>
	<?php if ( $args['error'] ) : ?>
		<p class="sk-field__error" id="<?php echo esc_attr( $id . '-error' ); ?>"><?php echo skarbnychka_icon( 'alert' ); // phpcs:ignore WordPress.Security.EscapeOutput ?><span><?php echo esc_html( $args['error'] ); ?></span></p>
	<?php elseif ( $args['hint'] ) : ?>
		<p class="sk-field__hint" id="<?php echo esc_attr( $id . '-hint' ); ?>"><?php echo esc_html( $args['hint'] ); ?></p>
	<?php endif; ?>
</div>
