export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // "<" di-escape agar JSON tidak bisa menutup tag script
  return (
    <script type="application/ld+json">{JSON.stringify(data).replace(/</g, '\\u003c')}</script>
  );
}
