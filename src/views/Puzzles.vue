<template>
  <div class="min-h-screen bg-bg-primary text-text-primary">
    <!-- Header -->
    <div class="bg-bg-secondary border-b border-gold-700/30">
      <div class="max-w-7xl mx-auto px-4 py-6">
        <h1 class="text-4xl md:text-5xl font-display text-gold-400 mb-2">谜题大全</h1>
        <p class="text-text-secondary text-lg">生化危机4重制版 - 所有谜题攻略</p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Filters -->
      <div class="bg-bg-secondary rounded-lg p-6 mb-8 border border-gold-700/20">
        <div class="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <!-- Region Filter -->
          <div class="flex-1 w-full md:w-auto">
            <label class="block text-gold-400 font-display mb-2 text-sm">地区筛选</label>
            <div class="flex gap-2 flex-wrap">
              <button
                v-for="region in regions"
                :key="region.id"
                @click="selectedRegion = region.id"
                :class="[
                  'px-4 py-2 rounded font-body transition-all duration-200 border',
                  selectedRegion === region.id
                    ? 'bg-gold-900/30 border-gold-500 text-gold-400'
                    : 'bg-transparent border-gold-700/30 text-text-secondary hover:border-gold-500/50'
                ]"
              >
                {{ region.name }}
              </button>
            </div>
          </div>

          <!-- Type Filter -->
          <div class="flex-1 w-full md:w-auto">
            <label class="block text-gold-400 font-display mb-2 text-sm">类型筛选</label>
            <div class="flex gap-2 flex-wrap">
              <button
                v-for="type in puzzleTypes"
                :key="type.id"
                @click="selectedType = type.id"
                :class="[
                  'px-4 py-2 rounded font-body transition-all duration-200 border',
                  selectedType === type.id
                    ? 'bg-gold-900/30 border-gold-500 text-gold-400'
                    : 'bg-transparent border-gold-700/30 text-text-secondary hover:border-gold-500/50'
                ]"
              >
                {{ type.name }}
              </button>
            </div>
          </div>

          <!-- Reset Button -->
          <div class="w-full md:w-auto mt-4 md:mt-0">
            <button
              @click="resetFilters"
              class="px-6 py-2 rounded font-body transition-all duration-200 border border-gold-700/30 text-text-secondary hover:border-gold-500 hover:text-gold-400 bg-transparent"
            >
              重置筛选
            </button>
          </div>
        </div>
      </div>

      <!-- Puzzle Count -->
      <div class="mb-6">
        <p class="text-text-muted">
          显示 {{ filteredPuzzles.length }} / {{ totalPuzzles }} 个谜题
        </p>
      </div>

      <!-- Puzzles Grid -->
      <div v-if="filteredPuzzles.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="puzzle in filteredPuzzles"
          :key="puzzle.id"
          class="bg-bg-secondary rounded-lg border border-gold-700/20 overflow-hidden hover:border-gold-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/10"
        >
          <!-- Card Header -->
          <div class="p-5 border-b border-gold-700/20">
            <div class="flex items-start justify-between mb-3">
              <h3 class="text-xl font-display text-gold-400">{{ puzzle.name }}</h3>
              <span
                :class="[
                  'px-3 py-1 rounded text-sm font-body',
                  getDifficultyColor(puzzle.difficulty)
                ]"
              >
                {{ puzzle.difficulty }}
              </span>
            </div>
            <p class="text-gold-300/80 text-sm mb-2">{{ puzzle.nameEn }}</p>
            <div class="flex items-center gap-3 text-sm text-text-secondary">
              <span class="flex items-center gap-1">
                <span class="w-2 h-2 rounded-full bg-gold-500"></span>
                {{ puzzle.chapterTitle }}
              </span>
              <span>•</span>
              <span>{{ puzzle.typeLabel }}</span>
            </div>
          </div>

          <!-- Card Body -->
          <div class="p-5">
            <!-- Location -->
            <div class="mb-4">
              <h4 class="text-gold-400 text-sm font-display mb-2">位置</h4>
              <p class="text-text-secondary">{{ puzzle.location }}</p>
            </div>

            <!-- Description -->
            <div class="mb-4">
              <h4 class="text-gold-400 text-sm font-display mb-2">描述</h4>
              <p class="text-text-secondary">{{ puzzle.description }}</p>
            </div>

            <!-- Hint -->
            <div class="mb-4 bg-gold-900/20 rounded-lg p-3 border border-gold-700/20">
              <h4 class="text-gold-400 text-sm font-display mb-1">提示</h4>
              <p class="text-text-secondary text-sm">{{ puzzle.hint }}</p>
            </div>

            <!-- Reward -->
            <div class="mb-4">
              <h4 class="text-gold-400 text-sm font-display mb-2">奖励</h4>
              <p class="text-text-secondary">{{ puzzle.reward }}</p>
            </div>

            <!-- Expand Solution Button -->
            <button
              @click="toggleSolution(puzzle.id)"
              :class="[
                'w-full py-3 rounded-lg font-body transition-all duration-200 border flex items-center justify-center gap-2',
                expandedPuzzles.includes(puzzle.id)
                  ? 'bg-gold-900/20 border-gold-500 text-gold-400'
                  : 'bg-transparent border-gold-700/30 text-text-secondary hover:border-gold-500 hover:text-gold-400'
              ]"
            >
              <span>{{ expandedPuzzles.includes(puzzle.id) ? '隐藏解决方案' : '查看解决方案' }}</span>
              <svg
                :class="[
                  'w-5 h-5 transition-transform duration-200',
                  expandedPuzzles.includes(puzzle.id) ? 'rotate-180' : ''
                ]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            <!-- Expanded Solution -->
            <transition
              enter-active-class="transition-all duration-200 ease-out"
              enter-from-class="max-h-0 opacity-0"
              enter-to-class="max-h-96 opacity-100"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="max-h-96 opacity-100"
              leave-to-class="max-h-0 opacity-0"
            >
              <div
                v-if="expandedPuzzles.includes(puzzle.id)"
                class="mt-4 space-y-3"
              >
                <!-- Solution Steps -->
                <div>
                  <h4 class="text-gold-400 text-sm font-display mb-2">解决步骤</h4>
                  <ol class="list-decimal list-inside space-y-1 text-text-secondary text-sm">
                    <li
                      v-for="(step, index) in puzzle.solution"
                      :key="index"
                    >
                      {{ step }}
                    </li>
                  </ol>
                </div>

                <!-- Solution Code -->
                <div class="bg-bg-primary rounded-lg p-3 border border-gold-700/20">
                  <h4 class="text-gold-400 text-sm font-display mb-1">解决方案代码</h4>
                  <p class="text-gold-300 font-mono text-sm">{{ puzzle.solutionCode }}</p>
                </div>

                <!-- Tips -->
                <div>
                  <h4 class="text-gold-400 text-sm font-display mb-2">小贴士</h4>
                  <ul class="list-disc list-inside space-y-1 text-text-secondary text-sm">
                    <li v-for="(tip, index) in puzzle.tips" :key="index">
                      {{ tip }}
                    </li>
                  </ul>
                </div>
              </div>
            </transition>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div v-else class="text-center py-16">
        <div class="text-6xl mb-4">🎯</div>
        <h3 class="text-2xl font-display text-gold-400 mb-2">未找到匹配的谜题</h3>
        <p class="text-text-secondary">
          尝试重置筛选条件，或查看所有谜题
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  puzzleTypes,
  regions,
  puzzles,
  getPuzzlesByChapter,
  getPuzzlesByRegion,
  getPuzzlesByType,
  getTotalPuzzles
} from '../data/puzzles.js'

// State
const selectedRegion = ref('all')
const selectedType = ref('all')
const expandedPuzzles = ref([])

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
const toggleSolution = (id) => {
  const index = expandedPuzzles.value.indexOf(id)
  if (index > -1) {
    expandedPuzzles.value.splice(index, 1)
  } else {
    expandedPuzzles.value.push(id)
  }
}

const resetFilters = () => {
  selectedRegion.value = 'all'
  selectedType.value = 'all'
}

const getDifficultyColor = (difficulty) => {
  const colors = {
    '简单': 'bg-green-900/30 border-green-700/30 text-green-400',
    '中等': 'bg-yellow-900/30 border-yellow-700/30 text-yellow-400',
    '困难': 'bg-red-900/30 border-red-700/30 text-red-400'
  }
  return colors[difficulty] || 'bg-gray-900/30 border-gray-700/30 text-gray-400'
}
</script>

<style scoped>
/* Custom scrollbar for solution panel */
.max-h-96 {
  overflow-y: auto;
}

.max-h-96::-webkit-scrollbar {
  width: 6px;
}

.max-h-96::-webkit-scrollbar-track {
  background: #1A1A2E;
  border-radius: 3px;
}

.max-h-96::-webkit-scrollbar-thumb {
  background: #D4AF37;
  border-radius: 3px;
}

.max-h-96::-webkit-scrollbar-thumb:hover {
  background: #F59E0B;
}
</style>
