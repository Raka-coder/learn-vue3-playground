# Modul 04: Provide & Inject

Provide & Inject adalah fitur untuk mengatasi **Prop Drilling** (ketika data harus dilewatkan melalui banyak komponen perantara yang sebenarnya tidak butuh data tersebut).

- **`provide('key', value)`**: Komponen leluhur (Ancestor) menyediakan data/fungsi.
- **`inject('key', defaultValue)`**: Komponen turunan (Descendant) manapun di bawahnya dapat langsung mengambil data tersebut.
