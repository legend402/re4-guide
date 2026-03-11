<script setup>
import { ref, computed } from 'vue'
import { bosses } from '../data/bosses.js'
import { Skull, MapPin, Shield, Sword, ChevronDown, ChevronUp, Target } from 'lucide-vue-next'

const selectedType = ref('all')
const expandedId = ref(null)

const bossTypes = computed(() => {
  const types = [...new Set(bosses.map(b => b.type))]
  return ['all', ...types]
})

const filteredBosses = computed(() => {
  if (selectedType.value === 'all') return bosses
  return bosses.filter(b => b.type === selectedType.value)
})

const toggleExpand = (id) => {
  expandedId.value = expandedId.value === id ? null : id
}

const typeConfig = {
  'all': { name: '全部', color: 'from-gray-600 to-gray-700' },
  '主线Boss': { name: '主线Boss', color: 'from-red-600 to-rose-700' },
  '精英敌人': { name: '精英敌人', color: 'from-orange-600 to-red-700' },
  'DLC': { name: 'DLC', color: 'from-purple-600 to-violet-700' }
}

const difficultyStars = (level) => '★'.repeat(level) + '☆'.repeat(5 - level)
</script>

<template>
  <div class="min-h-screen bg-bg-primary text-text-primary pb-20">
    <!-- Hero -->
    <div class="relative overflow-hidden py-16">
      <div class="absolute inset-0 bg-gradient-to-br from-red-500/5 via-transparent to-rose-500/5" />
      <div class="relative max-w-7xl mx-auto px-4 text-center">
        <h1 class="text-5xl md:text-6xl font-display text-gradient-gold mb-4 animate-fade-in-up">
          Boss 攻略
        </h1>
        <p class="text-xl text-text-secondary animate-fade-in-up stagger-1">
          <span class="text-accent-gold font-bold">{{ bosses.length }}</span> 个 Boss 的完整攻略与弱点分析
        </p>
      </div>
    </div>

    <!-- Filters -->
    <div class="sticky top-16 z-40 bg-bg-primary/95 backdrop-blur-md border-b border-accent-gold/10 py-4">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-wrap gap-2 justify-center">
          <button
            v-for="type in bossTypes"
            :key="type"
            @click="selectedType = type"
            :class="[
              'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300',
              selectedType === type
                ? `bg-gradient-to-r ${typeConfig[type]?.color || 'from-red-600 to-rose-700'} text-white shadow-lg`
                : 'glass-card text-text-secondary hover:text-white'
            ]"
          >
            {{ typeConfig[type]?.name || type }}
            <span v-if="type !== 'all'" class="text-xs opacity-70 ml-1">
              ({{ bosses.filter(b => b.type === type).length }})
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Bosses Masonry Grid -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="masonry-grid">
        <div
          v-for="boss in filteredBosses"
          :key="boss.id"
          v-memo="[boss.id, selectedType, expandedId === boss.id]"
          class="masonry-item group glass-card rounded-2xl overflow-hidden card-lift"
        >
          <div class="p-6">
            <!-- Header -->
            <div class="flex items-start justify-between mb-4">
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-2">
                  <span 
                    class="px-2 py-0.5 rounded text-xs font-bold text-white bg-gradient-to-r"
                    :class="typeConfig[boss.type]?.color || 'from-red-600 to-rose-700'"
                  >
                    {{ boss.type }}
                  </span>
                  <span class="text-amber-400 text-sm">{{ difficultyStars(boss.difficulty || 3) }}</span>
                </div>
                <h3 class="text-2xl font-display text-text-primary group-hover:text-accent-gold transition-colors">
                  {{ boss.nameCn }}
                </h3>
                <p class="text-sm text-text-muted">{{ boss.name }}</p>
              </div>
              <button 
                @click="toggleExpand(boss.id)"
                class="p-2 rounded-lg glass-card text-text-muted hover:text-accent-gold transition-colors"
              >
                <ChevronDown v-if="expandedId !== boss.id" class="w-5 h-5" />
                <ChevronUp v-else class="w-5 h-5" />
              </button>
            </div>

            <!-- Locations -->
            <div class="flex flex-wrap gap-2 mb-4">
              <span
                v-for="location in boss.locations.slice(0, 2)"
                :key="location"
                class="flex items-center gap-1 px-2 py-1 rounded-lg bg-bg-primary/50 text-xs text-text-secondary"
              >
                <MapPin class="w-3 h-3 text-accent-green" />
                {{ location }}
              </span>
              <span v-if="boss.locations.length > 2" class="text-xs text-text-muted px-2 py-1">
                +{{ boss.locations.length - 2 }}
              </span>
            </div>

            <!-- Description -->
            <div class="mb-4">
              <p class="text-sm text-text-secondary">{{ boss.descriptionCn || boss.description }}</p>
            </div>

            <!-- Quick Stats -->
            <div class="flex flex-wrap gap-4 text-sm">
              <div class="flex items-center gap-2 text-text-muted">
                <Target class="w-4 h-4 text-red-400" />
                <span>弱点: <span class="text-red-400">{{ boss.weakness }}</span></span>
              </div>
            </div>

            <!-- Expanded Content -->
            <div v-if="expandedId === boss.id" class="mt-6 pt-6 border-t border-white/5 animate-scale-in space-y-4">
              <!-- Phases -->
              <div v-if="boss.phases?.length">
                <h4 class="text-sm font-bold text-accent-gold mb-3 flex items-center gap-2">
                  <Sword class="w-4 h-4" />
                  战斗阶段
                </h4>
                <div class="space-y-2">
                  <div
                    v-for="(phase, idx) in boss.phases"
                    :key="idx"
                    class="p-3 rounded-lg bg-bg-primary/50"
                  >
                    <div class="font-medium text-text-primary text-sm mb-1">{{ phase.name }}</div>
                    <div class="text-xs text-text-secondary">{{ phase.description }}</div>
                  </div>
                </div>
              </div>

              <!-- Strategy -->
              <div v-if="boss.strategy">
                <h4 class="text-sm font-bold text-accent-gold mb-2 flex items-center gap-2">
                  <Shield class="w-4 h-4" />
                  攻略策略
                </h4>
                <p class="text-sm text-text-secondary leading-relaxed">{{ boss.strategy }}</p>
              </div>

              <!-- Tips -->
              <div v-if="boss.tips?.length">
                <h4 class="text-sm font-bold text-accent-gold mb-2 flex items-center gap-2">
                  <Skull class="w-4 h-4" />
                  战斗技巧
                </h4>
                <ul class="space-y-1">
                  <li
                    v-for="(tip, idx) in boss.tips.slice(0, 3)"
                    :key="idx"
                    class="text-sm text-text-secondary flex items-start gap-2"
                  >
                    <span class="text-accent-gold mt-1">•</span>
                    <span>{{ tip }}</span>
                  </li>
                </ul>
              </div>

              <!-- Rewards -->
              <div v-if="boss.rewards?.length">
                <h4 class="text-sm font-bold text-accent-gold mb-2">击败奖励</h4>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="reward in boss.rewards"
                    :key="reward"
                    class="px-2 py-1 rounded-lg bg-amber-500/10 text-amber-400 text-xs border border-amber-500/20"
                  >
                    {{ reward }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Accent -->
          <div 
            class="h-1 bg-gradient-to-r from-red-600 via-rose-500 to-red-600"
          />
        </div>
      </div>

      <!-- Empty -->
      <div v-if="filteredBosses.length === 0" class="text-center py-20">
        <div class="glass-card inline-flex items-center justify-center w-24 h-24 rounded-full mb-6">
          <Skull class="w-12 h-12 text-text-muted" />
        </div>
        <p class="text-text-secondary">没有找到匹配的 Boss</p>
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

@media (min-width: 1024px) {
  .masonry-grid {
    column-count: 2;
  }
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>