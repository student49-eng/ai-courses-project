<?php
/**
 * Підвал за макетом: знак і ©, посилання на сторінки програм; меню «footer» (наприклад, політика
 * конфіденційності), якщо його призначено.
 */

defined( 'ABSPATH' ) || exit;
?>
</main>

<footer class="sk-footer">
	<div class="sk-container sk-footer__inner">
		<div class="sk-footer__mark">
			<img src="<?php echo esc_url( skarbnychka_asset( 'img/logos/logo-mark.svg' ) ); ?>" width="44" height="44" alt="">
			<span class="sk-note">&copy; <?php echo esc_html( wp_date( 'Y' ) . ' ' . skarbnychka_brand_name() ); ?></span>
		</div>
		<div class="sk-footer__navs">
			<nav aria-label="<?php esc_attr_e( 'Programmes', 'skarbnychka' ); ?>">
				<ul class="sk-menu">
					<li><a href="<?php echo esc_url( skarbnychka_program_url( 5 ) ); ?>"><?php esc_html_e( 'Programme for 5-year-olds', 'skarbnychka' ); ?></a></li>
					<li><a href="<?php echo esc_url( skarbnychka_program_url( 6 ) ); ?>"><?php esc_html_e( 'Programme for 6-year-olds', 'skarbnychka' ); ?></a></li>
				</ul>
			</nav>
			<?php if ( has_nav_menu( 'footer' ) ) : ?>
				<nav aria-label="<?php esc_attr_e( 'Footer menu', 'skarbnychka' ); ?>">
					<?php
					wp_nav_menu(
						array(
							'theme_location' => 'footer',
							'container'      => false,
							'menu_class'     => 'sk-menu',
							'depth'          => 1,
							'fallback_cb'    => false,
						)
					);
					?>
				</nav>
			<?php endif; ?>
		</div>
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
