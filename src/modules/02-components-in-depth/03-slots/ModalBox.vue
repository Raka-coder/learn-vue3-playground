<template>
  <div class="modal-backdrop">
    <div class="modal-card">
      <!-- Named Slot: Header -->
      <header class="modal-header">
        <slot name="header">
          <h3>Judul Modal Default</h3>
        </slot>
      </header>

      <!-- Default Slot: Body -->
      <section class="modal-body">
        <slot>
          <p>Isi konten modal default.</p>
        </slot>
      </section>

      <!-- Named Slot: Footer -->
      <footer class="modal-footer">
        <slot name="footer"></slot>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  background: rgba(15, 23, 42, 0.4);
  padding: 1rem;
  border-radius: 8px;
}
.modal-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
  overflow: hidden;
}
.modal-header {
  padding: 0.75rem 1rem;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}
.modal-body {
  padding: 1rem;
  font-size: 0.9rem;
}
.modal-footer {
  padding: 0.75rem 1rem;
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}
</style>
