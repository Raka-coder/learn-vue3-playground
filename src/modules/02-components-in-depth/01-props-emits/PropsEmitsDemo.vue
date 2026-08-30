<script setup>
import { ref } from 'vue'
import PlayerCard from './PlayerCard.vue'

const players = ref([
  { id: 101, name: 'Raka Restu', score: 12 },
  { id: 102, name: 'Sarah Connor', score: 9 },
  { id: 103, name: 'Neo Anderson', score: 15 }
])

function handleAddPoint(id) {
  const p = players.value.find(item => item.id === id)
  if (p) p.score++
}

function handleResetPoint(id) {
  const p = players.value.find(item => item.id === id)
  if (p) p.score = 0
}
</script>

<template>
  <div class="demo-card">
    <div class="header">
      <span class="badge">Components In-Depth #1</span>
      <h3>Props Validation & Custom Emits</h3>
    </div>

    <div class="box">
      <h4>Leaderboard Game (Parent-Child Communication)</h4>
      <p class="desc">
        Parent mengirimkan objek data pemain via <code>:player="p"</code> (Props), dan menerima event <code>@add-point</code> dan <code>@reset-point</code> (Emits).
      </p>

      <div class="player-list">
        <PlayerCard 
          v-for="(p, index) in players" 
          :key="p.id" 
          :player="p" 
          :rank="index + 1"
          @add-point="handleAddPoint"
          @reset-point="handleResetPoint"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}
.header { margin-bottom: 1.5rem; }
.badge {
  background: #fdf4ff;
  color: #a21caf;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
}
h3 { margin: 0.5rem 0 0 0; color: #0f172a; }
.box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
}
h4 { margin: 0 0 0.5rem 0; color: #334155; }
.desc { color: #64748b; font-size: 0.9rem; margin-bottom: 1.25rem; }
.player-list { max-width: 500px; }
</style>
