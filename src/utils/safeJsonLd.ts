/**
 * Serializes a value as JSON that is safe to embed inside a <script> element.
 *
 * JSON.stringify does NOT escape "<", so an external value containing
 * "</script><img onerror=...>" would close the script tag and inject HTML.
 * Unicode escapes are lossless here: JSON.parse (and JSON-LD consumers)
 * decode them back to the original characters.
 */
export function safeJsonLd(value: unknown): string {
	const json = JSON.stringify(value) ?? "null";
	return json
		.replace(/</g, "\\u003c")
		.replace(/>/g, "\\u003e")
		.replace(/&/g, "\\u0026");
}
