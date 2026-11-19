<?php
/**
 * Скарбничка знань — підключення теми.
 *
 * Вигляд живе тут, логіка навчання (уроки, прогрес, реєстрація) — у плагіні skarbnychka-learning.
 */

defined( 'ABSPATH' ) || exit;

define( 'SKARBNYCHKA_VERSION', '0.1.0' );

require_once get_template_directory() . '/inc/icons.php';
require_once get_template_directory() . '/inc/template-tags.php';

function skarbnychka_setup() {
	load_theme_textdomain( 'skarbnychka', get_template_directory() . '/languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
	add_theme_support( 'responsive-embeds' );

	register_nav_menus(
		array(
			'primary' => __( 'Main menu', 'skarbnychka' ),
			'footer'  => __( 'Footer menu', 'skarbnychka' ),
		)
	);
}
add_action( 'after_setup_theme', 'skarbnychka_setup' );

/**
 * Порядок важливий: токени → компоненти дизайн-системи → базові стилі сторінок.
 */
function skarbnychka_enqueue_assets() {
	$dir = get_template_directory();
	$uri = get_template_directory_uri();

	$styles = array(
		'skarbnychka-tokens'     => array( 'tokens.css', array() ),
		'skarbnychka-components' => array( 'components.css', array( 'skarbnychka-tokens' ) ),
		'skarbnychka-base'       => array( 'base.css', array( 'skarbnychka-components' ) ),
		'skarbnychka-pages'      => array( 'pages.css', array( 'skarbnychka-base' ) ),
	);
	foreach ( $styles as $handle => $style ) {
		$path = '/assets/css/' . $style[0];
		wp_enqueue_style( $handle, $uri . $path, $style[1], (string) filemtime( $dir . $path ) );
	}
}
add_action( 'wp_enqueue_scripts', 'skarbnychka_enqueue_assets' );

/**
 * Основний шрифт потрібен одразу на першому екрані — завантажуємо його заздалегідь.
 */
function skarbnychka_preload_fonts() {
	$font = get_template_directory_uri() . '/assets/fonts/Nunito-Variable.woff2';
	printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( $font ) );
}
add_action( 'wp_head', 'skarbnychka_preload_fonts', 1 );

/**
 * Клас sk-root вмикає базові правила компонентів (box-sizing, шрифт, фон).
 */
function skarbnychka_body_class( $classes ) {
	$classes[] = 'sk-root';
	return $classes;
}
add_filter( 'body_class', 'skarbnychka_body_class' );

/**
 * «Налаштувати» → «Контакти»: адреса пошти для блоку «Контакти» на лендингу.
 */
function skarbnychka_customize_register( $wp_customize ) {
	$wp_customize->add_section(
		'skarbnychka_contacts',
		array( 'title' => __( 'Contacts', 'skarbnychka' ) )
	);
	$wp_customize->add_setting(
		'skarbnychka_contact_email',
		array(
			'default'           => '',
			'sanitize_callback' => 'sanitize_email',
		)
	);
	$wp_customize->add_control(
		'skarbnychka_contact_email',
		array(
			'label'   => __( 'Contact email', 'skarbnychka' ),
			'section' => 'skarbnychka_contacts',
			'type'    => 'email',
		)
	);
}
add_action( 'customize_register', 'skarbnychka_customize_register' );

function skarbnychka_favicon() {
	printf( '<link rel="icon" href="%s" type="image/svg+xml">' . "\n", esc_url( skarbnychka_asset( 'img/logos/logo-mark.svg' ) ) );
}
add_action( 'wp_head', 'skarbnychka_favicon' );

// Емодзі в текстах сайту не використовуються, тож скрипт WordPress для них зайвий.
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
