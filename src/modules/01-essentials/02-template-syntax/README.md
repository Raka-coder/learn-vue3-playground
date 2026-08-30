# Modul 02: Template Syntax & Bindings

Vue menggunakan sintaks template berbasis HTML yang memungkinkan rendering data reaktif secara deklaratif.

## Fitur Utama:
1. **Teks Interpolation**: `{{ message }}`
2. **Raw HTML**: `v-html="htmlContent"` (Gunakan hati-hati untuk mencegah XSS).
3. **Attribute Binding**: `v-bind:id="dynamicId"` atau shorthand `:id="dynamicId"`.
4. **JavaScript Expressions**: Berekspresi JS langsung di dalam kurung kurawal `{{ number + 1 }}` atau ternary `{{ ok ? 'YES' : 'NO' }}`.
