<?php
/**
 * Шапка: логотип (посилання на головну), меню, перемикач мови, «Увійти» або «Мій кабінет».
 */

defined( 'ABSPATH' ) || exit;
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="sk-skip" href="#content"><?php esc_html_e( 'Skip to content', 'skarbnychka' ); ?></a>

<header class="sk-header">
	<div class="sk-container sk-header__inner">
		<a class="sk-header__logo" href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
			<picture>
				<source media="(max-width:599px)" srcset="<?php echo esc_url( skarbnychka_asset( 'img/logos/logo-mark.svg' ) ); ?>" width="120" height="120">
				<img src="<?php echo esc_url( skarbnychka_asset( 'img/logos/logo-horizontal.svg' ) ); ?>" width="523" height="120" alt="<?php echo esc_attr( skarbnychka_brand_name() ); ?>">
			</picture>
		</a>

		<?php if ( has_nav_menu( 'primary' ) ) : ?>
			<nav class="sk-header__nav" aria-label="<?php esc_attr_e( 'Main menu', 'skarbnychka' ); ?>">
				<?php
				wp_nav_menu(
					array(
						'theme_location' => 'primary',
						'container'      => false,
						'menu_class'     => 'sk-menu',
						'depth'          => 1,
						'fallback_cb'    => false,
					)
				);
				?>
			</nav>
		<?php endif; ?>

		<div class="sk-header__actions">
			<?php get_template_part( 'template-parts/components/lang-switch' ); ?>
			<?php if ( is_user_logged_in() ) : ?>
				<a class="sk-btn sk-btn--secondary" href="<?php echo esc_url( skarbnychka_cabinet_url() ); ?>"><?php esc_html_e( 'My cabinet', 'skarbnychka' ); ?></a>
			<?php else : ?>
				<a class="sk-btn sk-btn--secondary" href="<?php echo esc_url( skarbnychka_login_url() ); ?>"><?php esc_html_e( 'Log in', 'skarbnychka' ); ?></a>
			<?php endif; ?>
		</div>
	</div>
</header>

<main id="content" class="sk-main" tabindex="-1">
