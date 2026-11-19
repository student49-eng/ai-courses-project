<?php
/**
 * SubjectIcon / плитка предмета. Значок декоративний (alt=""): поруч завжди є назва.
 * 'chip' => true — мала мітка предмета для заголовка уроку й фільтрів.
 *
 * @var array $args subject (ключ), name, meta (наприклад «8 із 24 уроків»), url, chip.
 */

defined( 'ABSPATH' ) || exit;

$args = wp_parse_args(
	$args,
	array(
		'subject' => 'read',
		'name'    => '',
		'meta'    => '',
		'url'     => '',
		'chip'    => false,
	)
);

$subject = in_array( $args['subject'], skarbnychka_subjects(), true ) ? $args['subject'] : 'read';
$icon    = skarbnychka_asset( 'img/icons/subject-' . $subject . '.svg' );

if ( $args['chip'] ) :
	?>
	<span class="sk-chip sk-subj-<?php echo esc_attr( $subject ); ?>"><img class="sk-chip__icon" src="<?php echo esc_url( $icon ); ?>" width="96" height="96" alt=""><?php echo esc_html( $args['name'] ); ?></span>
	<?php
	return;
endif;
?>
<?php
// Без 'url' плитка лише показує предмет (сторінки програм) і не реагує на курсор.
$tag = $args['url'] ? 'a' : 'div';
?>
<<?php echo $tag; // phpcs:ignore WordPress.Security.EscapeOutput ?> class="sk-tile sk-subj-<?php echo esc_attr( $subject ); ?><?php echo $args['url'] ? '' : ' sk-tile--static'; ?>"<?php echo $args['url'] ? ' href="' . esc_url( $args['url'] ) . '"' : ''; ?>>
	<img class="sk-tile__icon" src="<?php echo esc_url( $icon ); ?>" width="96" height="96" alt="">
	<span class="sk-tile__body">
		<span class="sk-tile__name"><?php echo esc_html( $args['name'] ); ?></span>
		<?php if ( $args['meta'] ) : ?>
			<span class="sk-tile__meta"><?php echo esc_html( $args['meta'] ); ?></span>
		<?php endif; ?>
	</span>
</<?php echo $tag; // phpcs:ignore WordPress.Security.EscapeOutput ?>>
