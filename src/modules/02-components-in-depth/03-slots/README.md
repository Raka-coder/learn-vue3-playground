# Modul 03: Slots (Content Distribution)

Slots memungkinkan sebuah komponen menerima konten HTML/Template dari komponen induknya.

## 3 Macam Slots di Vue:
1. **Default Slot**: `<slot></slot>`
2. **Named Slot**: `<slot name="header"></slot>` dan diisi parent dengan `<template #header>`
3. **Scoped Slot**: Child mengirim data ke template slot parent `<slot :item="data"></slot>`
