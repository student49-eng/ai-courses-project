<?php
/**
 * Допоміжні функції для шаблонів.
 */

defined( 'ABSPATH' ) || exit;

function skarbnychka_asset( $path ) {
	return get_template_directory_uri() . '/assets/' . ltrim( $path, '/' );
}

/**
 * Назва сайту не перекладається: англійський інтерфейс лишає «Скарбничка знань» (правило логотипа).
 */
function skarbnychka_brand_name() {
	return 'Скарбничка знань';
}

/**
 * Ключі предметів збігаються з класами sk-subj-<ключ> і файлами assets/img/icons/subject-<ключ>.svg.
 */
function skarbnychka_subjects() {
	return array( 'read', 'math', 'write', 'logic', 'world', 'eng', 'emo', 'neuro', 'creat' );
}

/**
 * Назви предметів для інтерфейсу (ключ => назва поточною мовою).
 */
function skarbnychka_subject_names() {
	return array(
		'read'  => __( 'Reading', 'skarbnychka' ),
		'math'  => __( 'Maths', 'skarbnychka' ),
		'write' => __( 'Writing', 'skarbnychka' ),
		'logic' => __( 'Logic and thinking', 'skarbnychka' ),
		'world' => __( 'The world around us', 'skarbnychka' ),
		'eng'   => __( 'English', 'skarbnychka' ),
		'emo'   => __( 'Emotional development', 'skarbnychka' ),
		'neuro' => __( 'Brain games', 'skarbnychka' ),
		'creat' => __( 'Creativity', 'skarbnychka' ),
	);
}

/**
 * Що входить у кожен предмет (ТЗ, розділ 3) — для сторінок програм.
 */
function skarbnychka_subject_descriptions() {
	return array(
		'read'  => __( 'Letters, sounds, syllables, first words', 'skarbnychka' ),
		'math'  => __( 'Counting, numbers, shapes, comparing', 'skarbnychka' ),
		'write' => __( 'Hand preparation, copybooks, graphic dictations', 'skarbnychka' ),
		'logic' => __( 'Memory, attention, puzzles', 'skarbnychka' ),
		'world' => __( 'Nature, seasons, animals', 'skarbnychka' ),
		'eng'   => '', // У ТЗ опису немає — лише назва предмета.
		'emo'   => __( 'Emotions, communication, behaviour at school', 'skarbnychka' ),
		'neuro' => __( 'Hand coordination, rhythm, cross-body moves', 'skarbnychka' ),
		'creat' => __( 'Drawing, modelling, appliqué, origami, music and rhythm, role play', 'skarbnychka' ),
	);
}

/**
 * Вік програми (5 або 6) для сторінки з шаблоном «Програма». Береться зі slug української
 * сторінки (program-5, program-6), тож англійський переклад може мати будь-який slug.
 */
function skarbnychka_program_age( $post_id = 0 ) {
	$post_id = $post_id ? $post_id : get_the_ID();
	if ( function_exists( 'pll_get_post' ) ) {
		$source  = pll_get_post( $post_id, 'uk' );
		$post_id = $source ? $source : $post_id;
	}
	return preg_match( '/^program-([56])$/', (string) get_post_field( 'post_name', $post_id ), $m ) ? (int) $m[1] : 0;
}

/**
 * Адреса сторінки за її slug українською; з Polylang — переклад поточною мовою.
 * Сторінки програм і реєстрації з'являться на етапах 4–6, доти посилання ведуть на /<slug>/.
 */
function skarbnychka_page_url( $slug ) {
	$page = get_page_by_path( $slug );
	if ( $page && function_exists( 'pll_get_post' ) ) {
		$translated = pll_get_post( $page->ID );
		if ( $translated ) {
			return get_permalink( $translated );
		}
	}
	return $page ? get_permalink( $page ) : home_url( '/' . $slug . '/' );
}

function skarbnychka_program_url( $age ) {
	return apply_filters( 'skarbnychka_program_url', skarbnychka_page_url( 'program-' . (int) $age ), (int) $age );
}

/**
 * @param int $age Вік, який форма реєстрації обере заздалегідь (0 — не обирати).
 */
function skarbnychka_register_url( $age = 0 ) {
	$url = skarbnychka_page_url( 'register' );
	if ( $age ) {
		$url = add_query_arg( 'age', (int) $age, $url );
	}
	return apply_filters( 'skarbnychka_register_url', $url, (int) $age );
}

/**
 * Мови для перемикача. З Polylang — реальні адреси перекладів; без нього — лише поточна мова,
 * а друга показується неактивною, доки сторінки іншою мовою немає.
 *
 * @return array[] code, label, name, hreflang, url (порожній — перекладу немає), current.
 */
function skarbnychka_languages() {
	$labels = array(
		'uk' => 'UA',
		'en' => 'EN',
	);
	$names  = array(
		'uk' => 'Українська',
		'en' => 'English',
	);

	if ( function_exists( 'pll_the_languages' ) ) {
		$raw = pll_the_languages(
			array(
				'raw'                    => 1,
				'hide_if_empty'          => 0,
				'hide_if_no_translation' => 0,
			)
		);
		$languages = array();
		foreach ( (array) $raw as $lang ) {
			$code        = $lang['slug'];
			$languages[] = array(
				'code'     => $code,
				'label'    => isset( $labels[ $code ] ) ? $labels[ $code ] : strtoupper( $code ),
				'name'     => $lang['name'],
				'hreflang' => str_replace( '_', '-', $lang['locale'] ),
				'url'      => empty( $lang['no_translation'] ) ? $lang['url'] : '',
				'current'  => ! empty( $lang['current_lang'] ),
			);
		}
		return $languages;
	}

	$current = 0 === strpos( determine_locale(), 'en' ) ? 'en' : 'uk';
	$languages = array();
	foreach ( $labels as $code => $label ) {
		$languages[] = array(
			'code'     => $code,
			'label'    => $label,
			'name'     => $names[ $code ],
			'hreflang' => $code,
			'url'      => $code === $current ? home_url( '/' ) : '',
			'current'  => $code === $current,
		);
	}
	return $languages;
}

/**
 * Адреси кабінету й входу. Сторінки з'являться на етапах 6–7; фільтри дають плагіну їх змінити.
 */
function skarbnychka_cabinet_url() {
	return apply_filters( 'skarbnychka_cabinet_url', home_url( '/cabinet/' ) );
}

function skarbnychka_login_url() {
	return apply_filters( 'skarbnychka_login_url', wp_login_url( skarbnychka_cabinet_url() ) );
}
