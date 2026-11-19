<?php
/**
 * Будує languages/uk.po з languages/uk.l10n.php (джерело перекладу — l10n.php).
 * Запуск: php tools/l10n-to-po.php
 */

$data = require __DIR__ . '/../languages/uk.l10n.php';

function skarbnychka_po_quote( $text ) {
	return '"' . addcslashes( $text, "\"\\\n" ) . '"';
}

$out  = "# Скарбничка знань — переклад інтерфейсу теми українською.\n";
$out .= "# Згенеровано з uk.l10n.php (tools/l10n-to-po.php); правте uk.l10n.php і перегенеруйте.\n";
$out .= "msgid \"\"\nmsgstr \"\"\n";
$out .= "\"Project-Id-Version: Skarbnychka\\n\"\n\"Language: uk\\n\"\n\"MIME-Version: 1.0\\n\"\n";
$out .= "\"Content-Type: text/plain; charset=UTF-8\\n\"\n\"Content-Transfer-Encoding: 8bit\\n\"\n";
$out .= '"Plural-Forms: ' . $data['plural-forms'] . "\\n\"\n\"X-Domain: skarbnychka\\n\"\n";

foreach ( $data['messages'] as $source => $translation ) {
	$out    .= "\n";
	$sources = explode( "\0", $source );
	$targets = explode( "\0", $translation );
	$out    .= 'msgid ' . skarbnychka_po_quote( $sources[0] ) . "\n";
	if ( isset( $sources[1] ) ) {
		$out .= 'msgid_plural ' . skarbnychka_po_quote( $sources[1] ) . "\n";
		foreach ( $targets as $i => $target ) {
			$out .= "msgstr[$i] " . skarbnychka_po_quote( $target ) . "\n";
		}
	} else {
		$out .= 'msgstr ' . skarbnychka_po_quote( $targets[0] ) . "\n";
	}
}

file_put_contents( __DIR__ . '/../languages/uk.po', $out );
echo count( $data['messages'] ) . " strings written\n";
