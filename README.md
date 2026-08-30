# 🚀 Vue 3 Mastery Studio

> **Interactive Learning Studio & Comprehensive Reference Platform for Vue 3 (Composition API & `<script setup>`), PrimeVue v5, and Modern Frontend Architecture.**

Vue 3 Mastery Studio adalah platform belajar Vue 3 modern dan interaktif yang memadukan **dokumentasi konsep mendalam (teori)** dengan **live playground (eksekusi komponen langsung)**. Dilengkapi dengan 6 kategori kurikulum utama, 24 modul pembelajaran bertahap, UI berbasis **PrimeVue v5 (Aura Preset)**, dan icon modern dari **Lucide Vue**.

---

## 📑 Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Struktur Kurikulum & Modul](#-struktur-kurikulum--modul)
- [Tech Stack](#-tech-stack)
- [Prasyarat](#-prasyarat)
- [Panduan Memulai (Getting Started)](#-panduan-memulai-getting-started)
- [Arsitektur Proyek](#-arsitektur-proyek)
- [Daftar Perintah (Available Scripts)](#-daftar-perintah-available-scripts)
- [Deployment](#-deployment)
- [Troubleshooting & FAQ](#-troubleshooting--faq)
- [Kontribusi & Lisensi](#-kontribusi--lisensi)

---

## ✨ Fitur Utama

- 🧭 **Dual-Pane Studio Layout**: Sidebar navigasi kiri scrollable dengan accordion kategori & live breadcrumb path.
- ⚡ **Split Mode Workspace**: Beralih instan antara mode **⚡ Live Playground** (uji coba komponen) dan **📖 Materi & Dokumentasi** (penjelasan markdown terformat rapi).
- 🔍 **Quick Search with AutoComplete**: Pencarian instan seluruh materi, konsep, dan keyword (`ref`, `props`, `routing`, `xss`, dll.) menggunakan PrimeVue AutoComplete.
- 🌓 **Adaptive Dark & Light Mode**: Sistem tema terintegrasi penuh dengan CSS Variables dan kelas tema `.p-dark` PrimeVue.
- 🛡️ **Zero Missing Icons**: 100% didukung icon vector SVG tajam dari `@lucide/vue`.
- 👣 **Seamless Bottom Navigation**: Navigasi *Previous* dan *Next* module card interaktif dengan smooth scrolling otomatis.

---

## 📚 Struktur Kurikulum & Modul

Aplikasi ini mencakup **6 Kelompok Kurikulum** dengan total **24 Modul** pembelajaran:

```text
├── 1. 📘 Essentials (Dasar)
│   ├── 01. Reactivity (ref, reactive, toRefs)
│   ├── 02. Template Syntax & Expressions
│   ├── 03. Computed & Watchers (watch vs watchEffect)
│   ├── 04. Class & Style Bindings (:class, :style)
│   ├── 05. Conditional & List Rendering (v-if, v-for, :key)
│   └── 06. Event & Form Handling (.prevent, .trim, .lazy)
│
├── 2. 🧩 Components In-Depth
│   ├── 01. Props Validation & Custom Emits
│   ├── 02. Component Two-Way Binding (defineModel())
│   ├── 03. Slots (Default, Named, Scoped Slots)
│   ├── 04. Provide & Inject (Anti Prop-Drilling)
│   └── 05. Dynamic & Async Components
│
├── 3. 📦 Built-in Components
│   ├── 01. <Transition> (Enter & Leave Animations)
│   ├── 02. <TransitionGroup> (List FLIP Reordering)
│   ├── 03. <KeepAlive> (Component Instance Caching)
│   ├── 04. <Teleport> (DOM Modal Portal to Body)
│   └── 05. <Suspense> (Async Dependencies & Fallbacks)
│
├── 4. ⚡ Advanced & Reusability
│   ├── 01. Custom Composables (Logic Reuse)
│   ├── 02. Template Refs (Direct DOM Access)
│   ├── 03. Lifecycle Hooks (onMounted, onUnmounted, etc.)
│   └── 04. Custom Directives (v-focus, v-highlight)
│
├── 5. 🚀 Scaling Up (Skalabilitas)
│   ├── 01. Global State Management (Store Pattern)
│   ├── 02. SPA Routing & Navigation Guards
│   ├── 03. API Data Fetching (Loading, Error, Retry)
│   └── 04. Async Chunking & Suspense
│
└── 6. 🛡️ Best Practices & Production
    ├── 01. Performance (shallowRef, v-memo)
    ├── 02. Reactivity Pitfalls & Anti-Patterns
    ├── 03. Security & XSS Prevention (DOMPurify concept)
    └── 04. Enterprise Clean Architecture
```

---

## 🛠️ Tech Stack

| Kategori | Teknologi | Deskripsi |
| :--- | :--- | :--- |
| **Framework** | [Vue 3.5+](https://vuejs.org/) | Composition API, `<script setup>`, `defineModel()` |
| **Build Tool** | [Vite 8](https://vitejs.dev/) | Next Generation Frontend Tooling |
| **UI Components** | [PrimeVue v5](https://primevue.org/) | Component Suite (Button, Input, Select, Dialog, Tag, etc.) |
| **Theme Engine** | `@primeuix/themes` | Preset *Aura* with dark mode token support |
| **Icons** | [`@lucide/vue`](https://lucide.dev/) | Consistent & clean SVG icons |
| **Font** | Google Fonts | *Plus Jakarta Sans* & *JetBrains Mono* |

---

## 📦 Prasyarat

Pastikan perangkat Anda telah terpasang:
- **Node.js**: Versi `18.0.0` atau yang lebih baru (disarankan `Node.js 20 LTS+`).
- **Package Manager**: `npm`, `pnpm`, atau `yarn`.
- **Git**: Untuk version control.

---

## 🚀 Panduan Memulai (Getting Started)

### 1. Clone Repository
```bash
# Menggunakan SSH (Rekomendasi)
git clone git@github.com:Raka-coder/learn-vue3-playground.git

# Atau menggunakan HTTPS
git clone https://github.com/Raka-coder/learn-vue3-playground.git

cd learn-vue3-playground
```

### 2. Install Dependensi
```bash
npm install
```

### 3. Jalankan Development Server
```bash
npm run dev
```
Buka browser Anda dan kunjungi **`http://localhost:5173`**.

### 4. Build untuk Production
```bash
npm run build
```
Hasil build yang teroptimasi akan berada pada direktori `dist/`.

---

## 🏛️ Arsitektur Proyek

```text
learn-vue3-playground/
├── public/                     # Static assets
├── src/
│   ├── assets/                 # Logo & graphic assets
│   ├── components/             # Reusable UI & Layout Components
│   │   ├── common/
│   │   │   ├── LucideIcon.vue      # Dynamic Lucide icon renderer
│   │   │   └── MarkdownReader.vue  # Safe markdown & code syntax parser
│   │   └── layout/
│   │       ├── StudioNavbar.vue    # Top sticky bar, search & theme toggle
│   │       ├── StudioSidebar.vue   # Left scrollable curriculum accordion
│   │       ├── StudioBottomNav.vue # Next/Prev navigation cards
│   │       ├── QuickSearch.vue     # AutoComplete search component
│   │       └── ModuleViewer.vue    # Workspace tabs (Demo vs Docs)
│   ├── modules/                # 24 Curriculum modules
│   │   ├── 01-essentials/          # Module 1..6 (Reactivity, Template, etc.)
│   │   ├── 02-components-in-depth/ # Module 1..5 (Props, Slots, Provide, etc.)
│   │   ├── 03-advanced-reusability/# Module 1..4 (Composables, Hooks, etc.)
│   │   ├── 04-scaling-up/          # Module 1..4 (Store, Routing, Fetch, etc.)
│   │   ├── 05-best-practices/      # Module 1..4 (Performance, Pitfalls, etc.)
│   │   ├── 06-builtin-components/  # Module 1..5 (Transition, KeepAlive, etc.)
│   │   └── registry.js             # Central curriculum definition & doc loader
│   ├── App.vue                 # Studio Root Component
│   ├── main.js                 # App entry point & PrimeVue configuration
│   └── style.css               # Global theme variables & responsive styles
├── index.html                  # HTML entry template
├── package.json                # Project manifest & dependencies
└── vite.config.js              # Vite configuration
```

---

## 📜 Daftar Perintah (Available Scripts)

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan local development server dengan Hot Module Replacement (HMR). |
| `npm run build` | Melakukan kompilasi dan optimasi bundle production ke folder `dist/`. |
| `npm run preview` | Menjalankan local web server untuk menguji hasil build direktori `dist/`. |

---

## 🌐 Deployment

Aplikasi ini adalah Static Single Page Application (SPA) murni, sehingga dapat di-deploy dengan sangat mudah di berbagai platform hosting modern:

### Vercel
```bash
# Menggunakan Vercel CLI
npx vercel
```
*Atau sambungkan repositori GitHub `Raka-coder/learn-vue3-playground` langsung ke dashboard Vercel (Framework Preset: **Vite**).*

### Netlify
```bash
# Menggunakan Netlify CLI
npx netlify deploy --prod --dir=dist
```

### GitHub Pages
1. Pastikan `base: './'` dikonfigurasi pada `vite.config.js`.
2. Jalankan `npm run build` dan push folder `dist/` ke branch `gh-pages`.

---

## ❓ Troubleshooting & FAQ

#### Q: Mengapa icon PrimeIcons `pi pi-*` tidak muncul?
> **A:** Proyek ini menggunakan **Lucide Vue Icons** (`@lucide/vue`) melalui komponen [`LucideIcon.vue`](src/components/common/LucideIcon.vue) untuk kualitas render vector SVG yang lebih tajam dan modern. Hindari penggunaan class string `pi pi-*`.

#### Q: Bagaimana cara menambahkan materi baru?
> **A:**
> 1. Buat folder baru di bawah `src/modules/{kategori}/XX-nama-modul/`.
> 2. Sediakan file `README.md` (materi) dan `NamaDemo.vue` (komponen interaktif).
> 3. Daftarkan modul baru pada array `curriculumGroups` di [`src/modules/registry.js`](src/modules/registry.js).

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah **[MIT License](LICENSE)** - bebas digunakan untuk keperluan edukasi, pembelajaran, dan pengembangan portofolio.

---

<p align="center">
  Dibuat dengan ❤️ oleh <a href="https://github.com/Raka-coder"><strong>Raka Restu Pratama</strong></a> untuk komunitas pengembang <strong>Vue.js</strong>.
</p>
