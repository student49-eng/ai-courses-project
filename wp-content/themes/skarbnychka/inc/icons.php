<?php
/**
 * Системні значки дизайн-системи: штрих 3, закруглені кінці, сітка 24px, колір currentColor.
 * Значки завжди стоять поруч із підписом, тому декоративні (aria-hidden).
 */

defined( 'ABSPATH' ) || exit;

function skarbnychka_icon( $name ) {
	$stroke = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">%s</svg>';
	$fill   = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">%s</svg>';

	switch ( $name ) {
		case 'check':
			return sprintf( $stroke, '3.6', '<path d="M5 12.5l4.5 4.5L19 7.5"/>' );
		case 'arrow':
			return sprintf( $stroke, '3', '<path d="M5 12h14M13 6l6 6-6 6"/>' );
		case 'download':
			return sprintf( $stroke, '2.8', '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>' );
		case 'eye':
			return sprintf( $stroke, '2.6', '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/>' );
		case 'plus':
			return sprintf( $stroke, '3', '<path d="M12 5v14M5 12h14"/>' );
		case 'alert':
			return sprintf( $stroke, '2.6', '<circle cx="12" cy="12" r="9.5"/><path d="M12 7v6"/><circle cx="12" cy="16.6" r="1.2" fill="currentColor" stroke="none"/>' );
		case 'play':
			return sprintf( $fill, '<path d="M8 5.5v13a1 1 0 001.5.9l10.5-6.5a1 1 0 000-1.8L9.5 4.6A1 1 0 008 5.5z"/>' );
		case 'lock':
			return sprintf( $fill, '<path d="M7 10V8a5 5 0 0110 0v2h.5A1.5 1.5 0 0119 11.5v8a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 015 19.5v-8A1.5 1.5 0 016.5 10zm2.5 0h5V8a2.5 2.5 0 00-5 0z"/>' );
		case 'star':
			return sprintf( $fill, '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/>' );
		case 'dot':
			return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="6" fill="currentColor"/></svg>';
	}
	return '';
}
