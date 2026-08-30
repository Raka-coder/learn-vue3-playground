<script setup>
import { ref, reactive, toRefs } from 'vue'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import LucideIcon from '../../../components/common/LucideIcon.vue'

// 1. Primitive ref
const counter = ref(0)

// 2. Reactive Object
const developer = reactive({
  name: 'Raka Restu',
  level: 'Junior Vue Dev',
  years: 1,
  skills: ['HTML', 'CSS', 'JavaScript']
})

// 3. toRefs demo
const { name, level, years } = toRefs(developer)

function levelUp() {
  years.value++
  if (years.value >= 3) {
    level.value = 'Senior Vue Master 🚀'
  } else if (years.value >= 2) {
    level.value = 'Mid-level Engineer 💻'
  }
}

function addSkill() {
  if (!developer.skills.includes('Vue 3')) {
    developer.skills.push('Vue 3')
  }
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Essentials #1</span>
      <h3>Reactivity: <code>ref</code>, <code>reactive</code> & <code>toRefs</code></h3>
    </div>

    <div class="grid">
      <!-- Ref Card -->
      <div class="box">
        <h4>1. <code>ref()</code> Primitive Counter</h4>
        <div class="counter-display">{{ counter }}</div>
        <div class="actions">
          <Button severity="secondary" size="small" @click="counter--">
            <template #icon><LucideIcon name="Minus" size="14" /></template>
          </Button>
          <Button label="Reset" severity="secondary" size="small" :outlined="true" @click="counter = 0" />
          <Button severity="success" size="small" @click="counter++">
            <template #icon><LucideIcon name="Plus" size="14" /></template>
          </Button>
        </div>
      </div>

      <!-- Reactive & toRefs Card -->
      <div class="box">
        <h4>2. <code>reactive()</code> & <code>toRefs()</code></h4>
        <p><strong>Nama:</strong> {{ name }}</p>
        <p><strong>Role:</strong> {{ level }}</p>
        <p><strong>Pengalaman:</strong> {{ years }} Tahun</p>
        <div class="skills-row">
          <Tag v-for="(skill, idx) in developer.skills" :key="idx" :value="skill" severity="info" />
        </div>
        <div class="btn-group mt-3">
          <Button label="Level Up" severity="success" size="small" @click="levelUp">
            <template #icon><LucideIcon name="Zap" size="14" /></template>
          </Button>
          <Button label="Skill Vue 3" severity="info" size="small" :outlined="true" @click="addSkill">
            <template #icon><LucideIcon name="Plus" size="14" /></template>
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
}
.header { margin-bottom: 1.5rem; }
.badge {
  background: #e0f2fe;
  color: #0369a1;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  text-transform: uppercase;
}
h3 { margin: 0.5rem 0 0 0; color: var(--text-main); }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
.box {
  background: var(--bg-box);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 1rem 0; color: var(--text-main); }
.counter-display {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--accent-color);
  text-align: center;
  margin-bottom: 1rem;
}
.actions {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}
.skills-row {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
}
.btn-group {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.mt-3 { margin-top: 0.75rem; }
</style>
