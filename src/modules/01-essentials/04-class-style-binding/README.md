# Modul 04: Class & Style Binding

Vue menyediakan penyempurnaan khusus untuk atribut `class` dan `style` ketika digunakan dengan `v-bind` (`:`).

## 1. Class Binding
- **Object Syntax**: `:class="{ active: isActive, 'text-danger': hasError }"`
- **Array Syntax**: `:class="[activeClass, errorClass]"`

## 2. Style Binding (Inline Styles)
- **Object Syntax**: `:style="{ color: activeColor, fontSize: fontSize + 'px' }"`
- Menggunakan camelCase (`fontSize`) atau kebab-case (`'font-size'`).
