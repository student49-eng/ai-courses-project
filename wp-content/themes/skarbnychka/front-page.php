<?php
/**
 * Лендинг (макет «Скарбничка знань — ключові екрани», Лендинг · ноутбук 1280 / телефон 360).
 * Секції — у template-parts/landing/, тексти — у файлах перекладів.
 */

defined( 'ABSPATH' ) || exit;

get_header();

foreach ( array( 'hero', 'about', 'ages', 'free', 'faq', 'contacts' ) as $section ) {
	get_template_part( 'template-parts/landing/' . $section );
}

get_footer();
