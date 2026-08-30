<script setup>
import { 
  BookOpen, 
  Component, 
  Boxes, 
  Zap, 
  TrendingUp, 
  ShieldCheck, 
  Search, 
  Sun, 
  Moon, 
  ChevronRight, 
  ChevronLeft,
  BookMarked,
  Play,
  FileCode,
  Sparkles,
  Layers,
  Plus,
  Minus,
  RefreshCw,
  Check,
  Trash2,
  X,
  ExternalLink,
  Bell,
  Eye,
  EyeOff,
  Home,
  Book,
  Lock,
  RotateCcw,
  Shuffle
} from '@lucide/vue'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  size: {
    type: [Number, String],
    default: 16
  },
  strokeWidth: {
    type: [Number, String],
    default: 2
  }
})

const icons = {
  BookOpen,
  Component,
  Boxes,
  Zap,
  TrendingUp,
  ShieldCheck,
  Search,
  Sun,
  Moon,
  ChevronRight,
  ChevronLeft,
  BookMarked,
  Play,
  FileCode,
  Sparkles,
  Layers,
  Plus,
  Minus,
  RefreshCw,
  Check,
  Trash2,
  X,
  ExternalLink,
  Bell,
  Eye,
  EyeOff,
  Home,
  Book,
  Lock,
  RotateCcw,
  Shuffle
}
</script>

<template>
  <component 
    :is="icons[name] || Sparkles" 
    :size="size" 
    :stroke-width="strokeWidth" 
    class="lucide-icon"
  />
</template>

<style scoped>
.lucide-icon {
  display: inline-block;
  vertical-align: middle;
  flex-shrink: 0;
}
</style>
