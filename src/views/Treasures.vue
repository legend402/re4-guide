<script setup>
import { ref, computed } from 'vue'
import { treasures, getCombinableTreasures } from '../data/treasures.js'
import { Gem, MapPin, ChevronDown, ChevronUp } from 'lucide-vue-next'

const selectedChapter = ref('all')
const selectedCategory = ref('all')
const expandedId = ref(null)

const uniqueChapters = computed(() => {
  const chapters = [...new Set(treasures.map(t => t.chapter))]
  return chapters.sort((a, b) => a - b)
})

const filteredTreasures = computed(() => {
  let result = [...treasures]
  
  if (selectedChapter.value !== 'all') {
    result = result.filter(t => t.chapter === selectedChapter.value)
  }
  
  if (selectedCategory.value !== 'all') {
    result = result.filter(t => t.category === selectedCategory.value)
  }
  
  return result
})

const combinableCount = computed(() => getCombinableTreasures().length)

const toggleExpand = (id) => {
  expandedId.value = expandedId.value === id ? null : id
}

const categoryConfig = {
  gem: { name: '宝石', color: 'from-purple-600 to-violet-700', text: 'text-purple-400' },
  combinable: { name: '可组合', color: 'from-amber-600 to-yellow-700', text: 'text-amber-400' },
  valuable: { name: '贵重', color: 'from-blue-600 to-cyan-700', text: 'text-blue-400' },
  special: { name: '特殊', color: 'from-rose-600 to-pink-700', text: 'text-rose-400' }
}
</script>

<template>
  <div class="min-h-screen bg-bg-primary text-text-primary pb-20">
    <!-- Hero -->
    <div class="relative overflow-hidden py-16">
      <div class="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-yellow-500/5" />
      <div class="relative max-w-7xl mx-auto px-4 text-center">
        <h1 class="text-5xl md:text-6xl font-display text-gradient-gold mb-4 animate-fade-in-up">
          宝藏收集
        </h1>
        <p class="text-xl text-text-secondary animate-fade-in-up stagger-1">
          <span class="text-accent-gold font-bold">{{ treasures.length }}</span> 种宝藏，
          <span class="text-amber-400 font-bold">{{ combinableCount }}</span> 种可组合
        </p>
      </div>
    </div>

    <!-- Filters -->
    <div class="sticky top-16 z-40 bg-bg-primary/95 backdrop-blur-md border-b border-accent-gold/10 py-4">
      <div class="max-w-7xl mx-auto px-4">
        <!-- Chapter Filter -->
        <div class="flex flex-wrap gap-2 justify-center mb-4">
          <button
            @click="selectedChapter = 'all'"
            :class="[
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300',
              selectedChapter === 'all'
                ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-lg'
                : 'glass-card text-text-secondary hover:text-accent-gold'
            ]"
          >
            全部
          </button>
          <button
            v-for="chapter in uniqueChapters"
            :key="chapter"
            @click="selectedChapter = chapter"
            :class="[
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300',
              selectedChapter === chapter
                ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-lg'
                : 'glass-card text-text-secondary hover:text-accent-gold'
            ]"
          >
            第{{ chapter }}章
          </button>
        </div>
        
        <!-- Category Filter -->
        <div class="flex gap-2 justify-center">
          <button
            v-for="cat in ['all', 'gem', 'combinable', 'valuable', 'special']"
            :key="cat"
            @click="selectedCategory = cat"
            :class="[
              'px-3 py-1 rounded-lg text-xs font-medium transition-all duration-300',
              selectedCategory === cat
                ? 'bg-accent-gold/20 text-accent-gold border border-accent-gold/40'
                : 'text-text-muted hover:text-text-secondary'
            ]"
          >
            {{ cat === 'all' ? '全部' : categoryConfig[cat].name }}
          </button>
        </div>
        
        <div class="mt-3 text-center text-sm text-text-muted">
          显示 <span class="text-accent-gold font-bold">{{ filteredTreasures.length }}</span> 个宝藏
        </div>
      </div>
    </div>

    <!-- Treasures Masonry Grid -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="masonry-grid treasures-grid">
        <div
          v-for="treasure in filteredTreasures"
          :key="treasure.id"
          v-memo="[treasure.id, selectedChapter, selectedCategory, expandedId === treasure.id]"
          class="masonry-item group glass-card rounded-2xl overflow-hidden card-lift"
        >
          <div class="p-5">
            <!-- Header -->
            <div class="flex items-start justify-between mb-3">
              <span 
                class="px-2 py-0.5 rounded text-xs font-bold text-white bg-gradient-to-r"
                :class="categoryConfig[treasure.category]?.color || 'from-blue-600 to-cyan-700'"
              >
                {{ categoryConfig[treasure.category]?.name || '贵重' }}
              </span>
              <button 
                @click="toggleExpand(treasure.id)"
                class="p-1 rounded text-text-muted hover:text-accent-gold transition-colors"
              >
                <ChevronDown v-if="expandedId !== treasure.id" class="w-4 h-4" />
                <ChevronUp v-else class="w-4 h-4" />
              </button>
            </div>

            <!-- Value -->
            <div class="text-3xl font-display text-gradient-gold mb-2">
              {{ treasure.baseValue?.toLocaleString() }}
              <span class="text-sm text-text-muted">ptas</span>
            </div>

            <!-- Name -->
            <h3 class="text-lg font-bold text-text-primary mb-1 group-hover:text-accent-gold transition-colors">
              {{ treasure.nameCn }}
            </h3>
            <p class="text-xs text-text-muted mb-3">{{ treasure.name }}</p>

            <!-- Location -->
            <div class="flex items-center gap-2 text-sm text-text-secondary mb-3">
              <MapPin class="w-4 h-4 text-accent-green" />
              <span>第{{ treasure.chapter }}章 · {{ treasure.locationCn }}</span>
            </div>

            <!-- Description -->
            <p class="text-sm text-text-muted line-clamp-2 mb-3">
              {{ treasure.descriptionCn }}
            </p>

            <!-- Gem Slots -->
            <div v-if="treasure.gemSlots" class="mb-3">
              <div class="text-xs text-text-muted mb-1">宝石槽位</div>
              <div class="flex items-center gap-2">
                <span v-if="treasure.gemSlots.circle" class="text-purple-400">
                  ● ×{{ treasure.gemSlots.circle }}
                </span>
                <span v-if="treasure.gemSlots.square" class="text-blue-400">
                  ■ ×{{ treasure.gemSlots.square }}
                </span>
              </div>
            </div>

            <!-- Expanded -->
            <div v-if="expandedId === treasure.id" class="mt-4 pt-4 border-t border-white/5 animate-scale-in">
              <p class="text-sm text-text-secondary">{{ treasure.descriptionCn }}</p>
            </div>
          </div>

          <!-- Bottom Accent -->
          <div 
            class="h-1 bg-gradient-to-r"
            :class="categoryConfig[treasure.category]?.color || 'from-blue-600 to-cyan-600'"
          />
        </div>
      </div>

      <!-- Empty -->
      <div v-if="filteredTreasures.length === 0" class="text-center py-20">
        <div class="glass-card inline-flex items-center justify-center w-24 h-24 rounded-full mb-6">
          <Gem class="w-12 h-12 text-text-muted" />
        </div>
        <p class="text-text-secondary">没有找到宝藏</p>
      </div>
    </div>
  </div>
</template>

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

@media (min-width: 640px) {
  .masonry-grid {
    column-count: 2;
  }
}

@media (min-width: 1024px) {
  .treasures-grid {
    column-count: 3;
  }
}

@media (min-width: 1280px) {
  .treasures-grid {
    column-count: 4;
  }
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>