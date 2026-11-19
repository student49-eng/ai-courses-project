<?php
/**
 * «Контакти». Адреса пошти й хто відповідає — відкрите питання власниці; доки адресу не задано
 * в «Налаштувати» → «Контакти», показуємо заглушку з макета. Форма (Contact Form 7) — окремий крок.
 */

defined( 'ABSPATH' ) || exit;

$email = sanitize_email( get_theme_mod( 'skarbnychka_contact_email', '' ) );
?>
<section class="sk-sec sk-sec--alt" aria-labelledby="sk-contacts">
	<div class="sk-container sk-contacts">
		<h2 id="sk-contacts"><?php esc_html_e( 'Contacts', 'skarbnychka' ); ?></h2>
		<?php if ( $email ) : ?>
			<p class="sk-lead"><a href="<?php echo esc_url( 'mailto:' . $email ); ?>"><?php echo esc_html( $email ); ?></a></p>
		<?php else : ?>
			<p class="sk-lead"><?php esc_html_e( '[email address]', 'skarbnychka' ); ?></p>
		<?php endif; ?>
		<p class="sk-note"><?php esc_html_e( 'We reply to messages: [who and when — open question].', 'skarbnychka' ); ?></p>
	</div>
</section>
