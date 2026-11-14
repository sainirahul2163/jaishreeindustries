/**
 * JSON-LD, emitted safely.
 *
 * `JSON.stringify` escapes quotes and backslashes but leaves `<` alone, so a
 * content string that ever contained `</script>` would close the tag early and
 * spill the rest of the graph into the document as markup. Nothing in
 * `lib/*.ts` does today — this is insurance against the day someone writes an
 * FAQ answer about `<h1>` tags or pastes copy with an HTML fragment in it.
 *
 * Escaping `<` as `<` is valid JSON and valid JavaScript, parses
 * identically, and is what Google's own structured-data guidance recommends.
 * `>` and `&` go the same way so the payload is inert in any parsing mode.
 */
export function jsonLdScript(schema: unknown) {
  return {
    __html: JSON.stringify(schema)
      .replace(/</g, "\\u003c")
      .replace(/>/g, "\\u003e")
      .replace(/&/g, "\\u0026"),
  };
}

/** A ready `<script type="application/ld+json">` for a schema object. */
export function JsonLd({ schema }: { schema: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLdScript(schema)}
    />
  );
}
