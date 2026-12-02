/**
 * JsonLd — injects a <script type="application/ld+json"> block into the
 * page for Schema.org structured data.
 *
 * Server component — no "use client" needed. Pass any valid Schema.org
 * object (or array of objects) as `schema`.
 */
export default function JsonLd({ schema }: { schema: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // dangerouslySetInnerHTML is safe here because we control the schema
      // object and JSON.stringify escapes all special characters.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
