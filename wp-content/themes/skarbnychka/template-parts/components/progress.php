<?php
/**
 * Progress — смуга прогресу програми чи предмета; число «8 із 24 уроків» завжди поруч зі смугою.
 *
 * @var array $args label, done, total.
 */

defined( 'ABSPATH' ) || exit;

$args = wp_parse_args(
	$args,
	array(
		'label' => '',
		'done'  => 0,
		'total' => 0,
	)
);

$total    = max( 0, (int) $args['total'] );
$done     = min( max( 0, (int) $args['done'] ), $total );
$percent  = $total ? round( $done / $total * 100 ) : 0;
$complete = $total && $done === $total;

/* translators: 1: completed lessons, 2: total lessons. */
$count = sprintf( _n( '%1$d of %2$d lesson', '%1$d of %2$d lessons', $total, 'skarbnychka' ), $done, $total );
?>
<div class="sk-progress<?php echo $complete ? ' sk-progress--done' : ''; ?>">
	<div class="sk-progress__row"><span><?php echo esc_html( $args['label'] ); ?></span><span><?php echo esc_html( $count ); ?></span></div>
	<div class="sk-progress__bar" role="progressbar" aria-valuemin="0" aria-valuemax="<?php echo esc_attr( $total ); ?>" aria-valuenow="<?php echo esc_attr( $done ); ?>" aria-valuetext="<?php echo esc_attr( $count ); ?>" aria-label="<?php echo esc_attr( $args['label'] ); ?>">
		<div class="sk-progress__fill" style="width:<?php echo esc_attr( $percent ); ?>%"></div>
	</div>
	<?php if ( $complete ) : ?>
		<span class="sk-progress__note"><?php echo skarbnychka_icon( 'check' ); // phpcs:ignore WordPress.Security.EscapeOutput ?><?php esc_html_e( 'Programme complete', 'skarbnychka' ); ?></span>
	<?php endif; ?>
</div>
