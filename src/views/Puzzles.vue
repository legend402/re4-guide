<template>
  <div class="min-h-screen bg-bg-primary text-text-primary pb-20">
    <!-- Hero Section -->
    <div class="relative overflow-hidden py-16">
      <div class="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-violet-500/5" />
      <div class="relative max-w-7xl mx-auto px-4 text-center">
        <h1 class="text-5xl md:text-6xl font-display text-gradient-gold mb-4 animate-fade-in-up">
          谜题大全
        </h1>
        <p class="text-xl text-text-secondary animate-fade-in-up stagger-1">
          <span class="text-accent-gold font-bold">{{ totalPuzzles }}</span> 个谜题，详细攻略解析
        </p>
      </div>
    </div>

    <!-- Filters -->
    <div class="sticky top-16 z-40 bg-bg-primary/95 backdrop-blur-md border-b border-accent-gold/10 py-4">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <!-- Region Filter -->
          <div class="flex flex-wrap gap-2">
            <button
              v-for="region in regions"
              :key="region.id"
              @click="selectedRegion = region.id"
              :class="[
                'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300',
                selectedRegion === region.id
                  ? 'bg-gradient-to-r from-purple-600 to-violet-700 text-white shadow-lg'
                  : 'glass-card text-text-secondary hover:text-white'
              ]"
            >
              {{ region.name }}
            </button>
          </div>

          <!-- Type Filter -->
          <div class="flex flex-wrap gap-2">
            <button
              v-for="type in puzzleTypes"
              :key="type.id"
              @click="selectedType = type.id"
              :class="[
                'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300',
                selectedType === type.id
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg'
                  : 'glass-card text-text-secondary hover:text-white'
              ]"
            >
              {{ type.name }}
            </button>
          </div>

          <!-- Reset Button -->
          <button
            @click="resetFilters"
            class="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 glass-card text-text-secondary hover:text-accent-gold"
          >
            <RotateCcw class="w-4 h-4 inline mr-1" />
            重置
          </button>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Stats -->
      <div class="mb-6 flex items-center gap-2 text-text-muted">
        <Puzzle class="w-4 h-4 text-accent-gold" />
        <span>显示 <span class="text-accent-gold font-bold">{{ filteredPuzzles.length }}</span> / {{ totalPuzzles }} 个谜题</span>
      </div>

      <!-- Puzzles Masonry Grid -->
      <div v-if="filteredPuzzles.length > 0" class="masonry-grid">
        <div
          v-for="puzzle in filteredPuzzles"
          :key="puzzle.id"
          class="masonry-item group glass-card rounded-2xl overflow-hidden card-lift"
        >
          <!-- Card Header -->
          <div class="p-5 border-b border-white/5 bg-gradient-to-r from-bg-secondary to-bg-primary">
            <div class="flex items-start justify-between mb-3">
              <h3 class="text-xl font-display text-text-primary group-hover:text-accent-gold transition-colors">
                {{ puzzle.name }}
              </h3>
              <span
                :class="[
                  'px-3 py-1 rounded-lg text-xs font-bold',
                  getDifficultyColor(puzzle.difficulty)
                ]"
              >
                {{ puzzle.difficulty }}
              </span>
            </div>
            <p class="text-gold-300/80 text-sm mb-2">{{ puzzle.nameEn }}</p>
            <div class="flex items-center gap-3 text-sm text-text-secondary">
              <span class="flex items-center gap-1">
                <MapPin class="w-3 h-3 text-accent-gold" />
                {{ puzzle.chapterTitle }}
              </span>
              <span class="text-text-muted">•</span>
              <span class="flex items-center gap-1">
                <Tag class="w-3 h-3 text-accent-green" />
                {{ puzzle.typeLabel }}
              </span>
            </div>
          </div>

          <!-- Card Body -->
          <div class="p-5">
            <!-- Location -->
            <div class="mb-4">
              <h4 class="text-accent-gold text-sm font-display mb-1 flex items-center gap-2">
                <MapPin class="w-4 h-4" />
                位置
              </h4>
              <p class="text-text-secondary text-sm">{{ puzzle.location }}</p>
            </div>

            <!-- Description -->
            <div class="mb-4">
              <h4 class="text-accent-gold text-sm font-display mb-1 flex items-center gap-2">
                <FileText class="w-4 h-4" />
                描述
              </h4>
              <p class="text-text-secondary text-sm">{{ puzzle.description }}</p>
            </div>

            <!-- Hint -->
            <div class="mb-4 bg-accent-gold/5 rounded-lg p-3 border border-accent-gold/20">
              <h4 class="text-accent-gold text-sm font-display mb-1 flex items-center gap-2">
                <Lightbulb class="w-4 h-4" />
                提示
              </h4>
              <p class="text-text-secondary text-sm">{{ puzzle.hint }}</p>
            </div>

            <!-- Reward -->
            <div class="mb-4">
              <h4 class="text-accent-gold text-sm font-display mb-1 flex items-center gap-2">
                <Gift class="w-4 h-4" />
                奖励
              </h4>
              <p class="text-text-secondary text-sm">{{ puzzle.reward }}</p>
            </div>

            <!-- View Solution Button -->
            <button
              @click="openSolution(puzzle)"
              class="w-full py-3 rounded-xl font-body transition-all duration-200 border flex items-center justify-center gap-2 bg-transparent border-accent-gold/30 text-text-secondary hover:border-accent-gold hover:text-accent-gold hover:bg-accent-gold/10"
            >
              <Key class="w-4 h-4" />
              <span>查看解决方案</span>
            </button>
          </div>

          <!-- Bottom Accent -->
          <div class="h-1 bg-gradient-to-r from-purple-600 via-violet-500 to-purple-600" />
        </div>
      </div>

      <!-- No Results -->
      <div v-else class="text-center py-20">
        <div class="glass-card inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 animate-fade-in-up">
          <Puzzle class="w-12 h-12 text-text-muted" />
        </div>
        <h3 class="text-2xl font-display text-accent-gold mb-2 animate-fade-in-up stagger-1">未找到匹配的谜题</h3>
        <p class="text-text-secondary animate-fade-in-up stagger-2">
          尝试重置筛选条件，或查看所有谜题
        </p>
      </div>
    </div>

    <!-- Solution Modal Overlay -->
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="selectedPuzzle"
        class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        @click="closeSolution"
      >
        <!-- Modal Content -->
        <Transition
          enter-active-class="transition-all duration-300 ease-out"
          enter-from-class="opacity-0 scale-95 translate-y-4"
          enter-to-class="opacity-100 scale-100 translate-y-0"
          leave-active-class="transition-all duration-200 ease-in"
          leave-from-class="opacity-100 scale-100 translate-y-0"
          leave-to-class="opacity-0 scale-95 translate-y-4"
        >
          <div
            v-if="selectedPuzzle"
            class="bg-bg-secondary rounded-2xl border border-accent-gold/30 shadow-2xl shadow-accent-gold/20 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
            @click.stop
          >
            <!-- Modal Header -->
            <div class="p-6 border-b border-white/5 flex items-start justify-between gap-4 bg-gradient-to-r from-bg-secondary to-bg-primary">
              <div class="flex-1 min-w-0">
                <h3 class="text-2xl font-display text-accent-gold mb-1 truncate">{{ selectedPuzzle.name }}</h3>
                <p class="text-text-secondary text-sm truncate">{{ selectedPuzzle.nameEn }}</p>
              </div>
              <button
                @click="closeSolution"
                class="flex-shrink-0 p-2 rounded-lg text-text-secondary hover:text-accent-gold hover:bg-accent-gold/10 transition-all"
              >
                <X class="w-6 h-6" />
              </button>
            </div>

            <!-- Modal Body - Scrollable -->
            <div class="p-6 overflow-y-auto flex-1 custom-scrollbar">
              <!-- Quick Info -->
              <div class="flex flex-wrap gap-4 mb-6 p-4 bg-bg-primary rounded-xl border border-white/5">
                <div class="flex items-center gap-2">
                  <MapPin class="w-4 h-4 text-accent-gold" />
                  <span class="text-sm text-text-secondary">{{ selectedPuzzle.location }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <Gift class="w-4 h-4 text-accent-gold" />
                  <span class="text-sm text-text-secondary">{{ selectedPuzzle.reward }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <BarChart3 class="w-4 h-4 text-accent-gold" />
                  <span class="text-sm" :class="getDifficultyTextColor(selectedPuzzle.difficulty)">{{ selectedPuzzle.difficulty }}</span>
                </div>
              </div>

              <!-- Solution Steps -->
              <div class="mb-6">
                <h4 class="text-lg font-display text-accent-gold mb-3 flex items-center gap-2">
                  <ListOrdered class="w-5 h-5" />
                  解决步骤
                </h4>
                <div class="space-y-3">
                  <div
                    v-for="(step, index) in selectedPuzzle.solution"
                    :key="index"
                    class="flex gap-3 p-4 bg-bg-primary rounded-xl border border-white/5"
                  >
                    <span class="flex-shrink-0 w-7 h-7 rounded-full bg-accent-gold text-bg-primary flex items-center justify-center text-sm font-bold">
                      {{ index + 1 }}
                    </span>
                    <p class="text-text-secondary text-sm leading-relaxed pt-0.5">{{ step }}</p>
                  </div>
                </div>
              </div>

              <!-- Solution Code -->
              <div v-if="selectedPuzzle.solutionCode" class="mb-6">
                <h4 class="text-lg font-display text-accent-gold mb-3 flex items-center gap-2">
                  <Key class="w-5 h-5" />
                  解决方案代码
                </h4>
                <div class="bg-bg-primary rounded-xl p-4 border border-accent-gold/30">
                  <code class="text-accent-gold font-mono text-lg tracking-wider">{{ selectedPuzzle.solutionCode }}</code>
                </div>
              </div>

              <!-- Tips -->
              <div v-if="selectedPuzzle.tips && selectedPuzzle.tips.length > 0" class="mb-6">
                <h4 class="text-lg font-display text-accent-gold mb-3 flex items-center gap-2">
                  <Sparkles class="w-5 h-5" />
                  小贴士
                </h4>
                <ul class="space-y-2">
                  <li
                    v-for="(tip, index) in selectedPuzzle.tips"
                    :key="index"
                    class="flex gap-3 text-text-secondary text-sm p-3 bg-bg-primary rounded-lg border border-white/5"
                  >
                    <span class="text-accent-gold flex-shrink-0">✦</span>
                    <span>{{ tip }}</span>
                  </li>
                </ul>
              </div>

              <!-- Hint Reminder -->
              <div class="p-4 bg-accent-gold/5 rounded-xl border border-accent-gold/20">
                <h4 class="text-accent-gold text-sm font-display mb-1 flex items-center gap-2">
                  <Lightbulb class="w-4 h-4" />
                  提示回顾
                </h4>
                <p class="text-text-secondary text-sm">{{ selectedPuzzle.hint }}</p>
              </div>
            </div>

            <!-- Modal Footer -->
            <div class="p-4 border-t border-white/5 flex justify-end bg-bg-primary/50">
              <button
                @click="closeSolution"
                class="px-6 py-2 rounded-xl font-body bg-accent-gold text-bg-primary hover:bg-accent-gold-light transition-colors font-bold"
              >
                关闭
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  puzzleTypes,
  regions,
  puzzles,
  getPuzzlesByRegion,
  getPuzzlesByType,
  getTotalPuzzles
} from '../data/puzzles.js'
import {
  Puzzle,
  MapPin,
  Tag,
  FileText,
  Lightbulb,
  Gift,
  Key,
  X,
  ListOrdered,
  BarChart3,
  Sparkles,
  RotateCcw
} from 'lucide-vue-next'

// State
const selectedRegion = ref('all')
const selectedType = ref('all')
const selectedPuzzle = ref(null)

// Computed
const totalPuzzles = computed(() => getTotalPuzzles())

const filteredPuzzles = computed(() => {
  let result = [...puzzles]

  // Filter by region
  if (selectedRegion.value !== 'all') {
    result = getPuzzlesByRegion(selectedRegion.value)
  }

  // Filter by type
  if (selectedType.value !== 'all') {
    result = getPuzzlesByType(selectedType.value)
  }

  return result
})

// Methods
const openSolution = (puzzle) => {
  selectedPuzzle.value = puzzle
  document.body.style.overflow = 'hidden'
}

const closeSolution = () => {
  selectedPuzzle.value = null
  document.body.style.overflow = ''
}

const resetFilters = () => {
  selectedRegion.value = 'all'
  selectedType.value = 'all'
}

const getDifficultyColor = (difficulty) => {
  const colors = {
    '简单': 'bg-green-900/30 border border-green-700/30 text-green-400',
    '中等': 'bg-yellow-900/30 border border-yellow-700/30 text-yellow-400',
    '困难': 'bg-red-900/30 border border-red-700/30 text-red-400'
  }
  return colors[difficulty] || 'bg-gray-900/30 border border-gray-700/30 text-gray-400'
}

const getDifficultyTextColor = (difficulty) => {
  const colors = {
    '简单': 'text-green-400',
    '中等': 'text-yellow-400',
    '困难': 'text-red-400'
  }
  return colors[difficulty] || 'text-gray-400'
}
</script>

<style scoped>
/* Masonry Grid Layout */
.masonry-grid {
  column-count: 1;
  column-gap: 1.5rem;
}

.masonry-item {
  break-inside: avoid;
  margin-bottom: 1.5rem;
}

@media (min-width: 768px) {
  .masonry-grid {
    column-count: 2;
  }
}

@media (min-width: 1024px) {
  .masonry-grid {
    column-count: 3;
  }
}

/* Custom scrollbar for modal */
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: #1A1A2E;
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #D4AF37;
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #F59E0B;
}

/* Prevent body scroll when modal is open */
:global(body) {
  overflow-x: hidden;
}
</style>
