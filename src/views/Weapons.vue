<script setup>
import { ref, computed } from 'vue'
import { weapons, weaponTypes } from '../data/weapons.js'
import { Sword, Crosshair, Zap, RotateCcw, Gauge, ChevronDown, ChevronUp } from 'lucide-vue-next'

const selectedType = ref('all')
const expandedId = ref(null)

const types = computed(() => ['all', ...Object.keys(weaponTypes)])

const filteredWeapons = computed(() => {
  if (selectedType.value === 'all') return weapons
  return weapons.filter(w => w.type === selectedType.value)
})

const toggleExpand = (id) => {
  expandedId.value = expandedId.value === id ? null : id
}

const typeConfig = {
  all: { name: '全部', gradient: 'from-gray-600 to-gray-700', color: 'text-gray-400' },
  handgun: { name: '手枪', gradient: 'from-blue-600 to-blue-700', color: 'text-blue-400' },
  shotgun: { name: '霰弹枪', gradient: 'from-red-600 to-red-700', color: 'text-red-400' },
  rifle: { name: '步枪', gradient: 'from-green-600 to-green-700', color: 'text-green-400' },
  smg: { name: '冲锋枪', gradient: 'from-purple-600 to-purple-700', color: 'text-purple-400' },
  magnum: { name: '马格南', gradient: 'from-amber-600 to-amber-700', color: 'text-amber-400' },
  melee: { name: '近战', gradient: 'from-slate-600 to-slate-700', color: 'text-slate-400' },
  special: { name: '特殊', gradient: 'from-rose-600 to-rose-700', color: 'text-rose-400' }
}

const getStatBar = (val) => {
  const pct = Math.min(100, (val / 10) * 100)
  let color = 'from-red-500 to-red-400'
  if (val >= 7) color = 'from-emerald-500 to-emerald-400'
  else if (val >= 5) color = 'from-blue-500 to-blue-400'
  else if (val >= 3) color = 'from-yellow-500 to-yellow-400'
  return { width: `${pct}%`, gradient: color }
}
</script>

<template>
  <div class="min-h-screen bg-bg-primary text-text-primary pb-20">
    <!-- Hero -->
    <div class="relative overflow-hidden py-16">
      <div class="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-red-500/5" />
      <div class="relative max-w-7xl mx-auto px-4 text-center">
        <h1 class="text-5xl md:text-6xl font-display text-gradient-gold mb-4 animate-fade-in-up">
          武器库
        </h1>
        <p class="text-xl text-text-secondary animate-fade-in-up stagger-1">
          <span class="text-accent-gold font-bold">{{ weapons.length }}</span> 种武器，独特的战斗风格
        </p>
      </div>
    </div>

    <!-- Filters -->
    <div class="sticky top-16 z-40 bg-bg-primary/95 backdrop-blur-md border-b border-accent-gold/10 py-4">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-wrap gap-2 justify-center">
          <button
            v-for="type in types"
            :key="type"
            @click="selectedType = type"
            :class="[
              'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2',
              selectedType === type
                ? `bg-gradient-to-r ${typeConfig[type].gradient} text-white shadow-lg`
                : 'glass-card text-text-secondary hover:text-white'
            ]"
          >
            <span>{{ typeConfig[type].name }}</span>
            <span v-if="type !== 'all'" class="text-xs opacity-70">
              ({{ weapons.filter(w => w.type === type).length }})
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Weapons Masonry Grid -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="masonry-grid">
        <div
          v-for="weapon in filteredWeapons"
          :key="weapon.id"
          v-memo="[weapon.id, selectedType, expandedId === weapon.id]"
          class="masonry-item group glass-card rounded-2xl overflow-hidden card-lift"
        >
          <div class="p-5">
            <!-- Header -->
            <div class="flex items-start justify-between mb-4">
              <div>
                <span 
                  class="inline-block px-2 py-0.5 rounded text-xs font-bold text-white bg-gradient-to-r mb-2"
                  :class="typeConfig[weapon.type].gradient"
                >
                  {{ typeConfig[weapon.type].name }}
                </span>
                <h3 class="text-xl font-bold text-text-primary group-hover:text-accent-gold transition-colors">
                  {{ weapon.nameCn }}
                </h3>
                <p class="text-xs text-text-muted">{{ weapon.name }}</p>
              </div>
              <button 
                @click="toggleExpand(weapon.id)"
                class="p-2 rounded-lg glass-card text-text-muted hover:text-accent-gold transition-colors"
              >
                <ChevronDown v-if="expandedId !== weapon.id" class="w-5 h-5" />
                <ChevronUp v-else class="w-5 h-5" />
              </button>
            </div>

            <!-- Stats -->
            <div class="space-y-2 mb-4">
              <div class="flex items-center gap-3">
                <Sword class="w-4 h-4 text-text-muted" />
                <span class="text-xs text-text-muted w-10">威力</span>
                <div class="flex-1 h-1.5 bg-bg-primary rounded-full overflow-hidden">
                  <div class="h-full rounded-full bg-gradient-to-r transition-all duration-500" :class="getStatBar(weapon.power).gradient" :style="{ width: getStatBar(weapon.power).width }" />
                </div>
                <span class="text-sm font-bold w-6 text-right" :class="typeConfig[weapon.type].color">{{ weapon.power }}</span>
              </div>
              <div class="flex items-center gap-3">
                <Zap class="w-4 h-4 text-text-muted" />
                <span class="text-xs text-text-muted w-10">速度</span>
                <div class="flex-1 h-1.5 bg-bg-primary rounded-full overflow-hidden">
                  <div class="h-full rounded-full bg-gradient-to-r transition-all duration-500" :class="getStatBar(weapon.speed).gradient" :style="{ width: getStatBar(weapon.speed).width }" />
                </div>
                <span class="text-sm font-bold w-6 text-right" :class="typeConfig[weapon.type].color">{{ weapon.speed }}</span>
              </div>
              <div class="flex items-center gap-3">
                <RotateCcw class="w-4 h-4 text-text-muted" />
                <span class="text-xs text-text-muted w-10">装填</span>
                <div class="flex-1 h-1.5 bg-bg-primary rounded-full overflow-hidden">
                  <div class="h-full rounded-full bg-gradient-to-r transition-all duration-500" :class="getStatBar(weapon.reload).gradient" :style="{ width: getStatBar(weapon.reload).width }" />
                </div>
                <span class="text-sm font-bold w-6 text-right" :class="typeConfig[weapon.type].color">{{ weapon.reload }}</span>
              </div>
              <div class="flex items-center gap-3">
                <Gauge class="w-4 h-4 text-text-muted" />
                <span class="text-xs text-text-muted w-10">弹容</span>
                <div class="flex-1 h-1.5 bg-bg-primary rounded-full overflow-hidden">
                  <div class="h-full rounded-full bg-gradient-to-r transition-all duration-500" :class="getStatBar(Math.min(weapon.capacity/3, 10)).gradient" :style="{ width: getStatBar(Math.min(weapon.capacity/3, 10)).width }" />
                </div>
                <span class="text-sm font-bold w-6 text-right" :class="typeConfig[weapon.type].color">{{ weapon.capacity }}</span>
              </div>
            </div>

            <!-- Description -->
            <p class="text-sm text-text-secondary line-clamp-2 mb-3">{{ weapon.descriptionCn }}</p>

            <!-- Location -->
            <div class="flex items-center gap-2 text-xs text-text-muted">
              <svg class="w-3 h-3 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span class="truncate">{{ weapon.locationCn }}</span>
            </div>

            <!-- Expanded Details -->
            <div v-if="expandedId === weapon.id" class="mt-4 pt-4 border-t border-white/5 animate-scale-in">
              <h4 class="text-sm font-bold text-accent-gold mb-2">升级路线</h4>
              <div class="space-y-1 text-sm">
                <div v-for="(level, idx) in weapon.upgrades?.levels?.slice(0, 3)" :key="idx" class="flex justify-between text-text-secondary">
                  <span>等级 {{ idx + 1 }}</span>
                  <span class="text-accent-gold">{{ level.cost?.toLocaleString() }} ptas</span>
                </div>
                <div v-if="weapon.upgrades?.exclusive" class="mt-2 text-amber-400 text-xs">
                  <span class="font-bold">专属改造:</span> {{ weapon.upgrades.exclusive }}
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Accent -->
          <div class="h-1 bg-gradient-to-r" :class="typeConfig[weapon.type].gradient" />
        </div>
      </div>

      <!-- Empty -->
      <div v-if="filteredWeapons.length === 0" class="text-center py-20">
        <div class="glass-card inline-flex items-center justify-center w-24 h-24 rounded-full mb-6">
          <Sword class="w-12 h-12 text-text-muted" />
        </div>
        <p class="text-text-secondary">该分类下暂无武器</p>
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

@media (min-width: 768px) {
  .masonry-grid {
    column-count: 2;
  }
}

@media (min-width: 1280px) {
  .masonry-grid {
    column-count: 3;
  }
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>