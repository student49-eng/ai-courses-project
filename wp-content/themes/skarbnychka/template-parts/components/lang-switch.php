<?php
/**
 * LangSwitch — «UA» / «EN» у шапці. Активна мова: галочка, підкреслення й фон, aria-current.
 * Мову без сторінки-перекладу показуємо неактивною кнопкою.
 */

defined( 'ABSPATH' ) || exit;

$languages = skarbnychka_languages();
if ( count( $languages ) < 2 ) {
	return;
}
?>
<nav class="sk-lang" aria-label="<?php esc_attr_e( 'Site language', 'skarbnychka' ); ?>">
	<?php foreach ( $languages as $lang ) : ?>
		<?php if ( $lang['current'] ) : ?>
			<a class="sk-lang__opt" href="<?php echo esc_url( $lang['url'] ); ?>" hreflang="<?php echo esc_attr( $lang['hreflang'] ); ?>" lang="<?php echo esc_attr( $lang['hreflang'] ); ?>" aria-label="<?php echo esc_attr( $lang['name'] ); ?>" aria-current="true"><?php echo skarbnychka_icon( 'check' ); // phpcs:ignore WordPress.Security.EscapeOutput ?><?php echo esc_html( $lang['label'] ); ?></a>
		<?php elseif ( $lang['url'] ) : ?>
			<a class="sk-lang__opt" href="<?php echo esc_url( $lang['url'] ); ?>" hreflang="<?php echo esc_attr( $lang['hreflang'] ); ?>" lang="<?php echo esc_attr( $lang['hreflang'] ); ?>" aria-label="<?php echo esc_attr( $lang['name'] ); ?>"><?php echo esc_html( $lang['label'] ); ?></a>
		<?php else : ?>
			<button class="sk-lang__opt" type="button" disabled lang="<?php echo esc_attr( $lang['hreflang'] ); ?>" aria-label="<?php echo esc_attr( $lang['name'] ); ?>"><?php echo esc_html( $lang['label'] ); ?></button>
		<?php endif; ?>
	<?php endforeach; ?>
</nav>
