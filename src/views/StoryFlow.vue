<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  storyFlow, 
  regions, 
  getFlowByRegion,
  getTotalChapters,
  getBossesList 
} from '../data/storyFlow.js'
import { 
  Map, 
  ChevronRight, 
  Skull, 
  Key, 
  Target,
  ChevronDown,
  Navigation
} from 'lucide-vue-next'

const router = useRouter()
const selectedRegion = ref('all')
const expandedChapter = ref(null)

// Filter chapters by region
const filteredChapters = computed(() => {
  if (selectedRegion.value === 'all') return storyFlow
  return getFlowByRegion(selectedRegion.value)
})

// Statistics
const totalChapters = getTotalChapters()
const totalBosses = getBossesList().length

// Toggle chapter expand
const toggleChapter = (id) => {
  expandedChapter.value = expandedChapter.value === id ? null : id
}

// Get region config
const getRegionConfig = (regionId) => {
  return regions.find(r => r.id === regionId) || regions[0]
}

// Navigate to chapter detail
const goToChapter = (chapterNum) => {
  router.push(`/chapters/ch${chapterNum}`)
}

// Region tabs
const regionTabs = [
  { id: 'all', name: '全部流程', color: 'from-amber-500 to-yellow-500' },
  ...regions.map(r => ({ id: r.id, name: r.name, color: r.color }))
]
</script>

<template>
  <div class="min-h-screen bg-bg-primary text-text-primary pb-20">
    <!-- Hero -->
    <div class="relative overflow-hidden py-16">
      <div class="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-purple-500/5" />
      <div class="relative max-w-7xl mx-auto px-4 text-center">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 animate-fade-in-up">
          <Navigation class="w-4 h-4 text-accent-gold" />
          <span class="text-sm text-text-secondary">完整流程指南</span>
        </div>
        
        <h1 class="text-5xl md:text-6xl font-display text-gradient-gold mb-4 animate-fade-in-up stagger-1">
          故事流程图
        </h1>
        <p class="text-xl text-text-secondary animate-fade-in-up stagger-2">
          <span class="text-accent-gold font-bold">{{ totalChapters }}</span> 章节 · 
          <span class="text-red-400 font-bold">{{ totalBosses }}</span> 场Boss战 · 
          3 大区域
        </p>
      </div>
    </div>

    <!-- Region Selector -->
    <div class="sticky top-16 z-40 bg-bg-primary/95 backdrop-blur-md border-b border-accent-gold/10 py-4">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-wrap gap-2 justify-center">
          <button
            v-for="tab in regionTabs"
            :key="tab.id"
            @click="selectedRegion = tab.id"
            :class="[
              'px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2',
              selectedRegion === tab.id
                ? `bg-gradient-to-r ${tab.color} text-white shadow-lg`
                : 'glass-card text-text-secondary hover:text-white'
            ]"
          >
            <Map v-if="tab.id !== 'all'" class="w-4 h-4" />
            <span>{{ tab.name }}</span>
            <span v-if="tab.id !== 'all'" class="text-xs opacity-70">
              ({{ getFlowByRegion(tab.id).length }}章)
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Flow Timeline -->
    <div class="max-w-5xl mx-auto px-4 py-8">
      <div class="relative">
        <!-- Timeline Line -->
        <div class="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-purple-500 to-red-500 opacity-30" />
        
        <!-- Chapters -->
        <div class="space-y-6">
          <div
            v-for="chapter in filteredChapters"
            :key="chapter.id"
            class="relative pl-16 md:pl-20"
          >
            <!-- Chapter Node -->
            <div 
              class="absolute left-0 top-0 w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-white font-display text-lg md:text-xl shadow-lg"
              :class="`bg-gradient-to-br ${getRegionConfig(chapter.region).color}`"
            >
              {{ chapter.chapter }}
            </div>
            
            <!-- Chapter Card -->
            <div class="glass-card rounded-2xl overflow-hidden card-lift">
              <!-- Header -->
              <div 
                class="p-5 cursor-pointer"
                @click="toggleChapter(chapter.id)"
              >
                <div class="flex items-start justify-between gap-4">
                  <div class="flex-1">
                    <!-- Region Badge -->
                    <div class="flex items-center gap-2 mb-2">
                      <span 
                        class="px-2 py-0.5 rounded text-xs font-bold text-white"
                        :class="`bg-gradient-to-r ${getRegionConfig(chapter.region).color}`"
                      >
                        {{ getRegionConfig(chapter.region).name }}
                      </span>
                      <span v-if="chapter.boss" class="px-2 py-0.5 rounded text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                        <Skull class="w-3 h-3 inline mr-1" />
                        Boss战
                      </span>
                    </div>
                    
                    <!-- Title -->
                    <h3 class="text-xl md:text-2xl font-display text-text-primary group-hover:text-accent-gold transition-colors">
                      {{ chapter.title }}
                    </h3>
                    <p class="text-sm text-text-muted">{{ chapter.titleEn }}</p>
                    
                    <!-- Location -->
                    <div class="flex items-center gap-2 mt-2 text-sm text-text-secondary">
                      <Map class="w-4 h-4 text-accent-green" />
                      <span>{{ chapter.location }}</span>
                    </div>
                    
                    <!-- Description -->
                    <p class="mt-3 text-sm text-text-secondary">{{ chapter.description }}</p>
                    
                    <!-- Key Items Preview -->
                    <div v-if="chapter.keyItems?.length" class="flex flex-wrap gap-2 mt-3">
                      <span
                        v-for="item in chapter.keyItems.slice(0, 3)"
                        :key="item"
                        class="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/10 text-amber-400 text-xs border border-amber-500/20"
                      >
                        <Key class="w-3 h-3" />
                        {{ item }}
                      </span>
                      <span v-if="chapter.keyItems.length > 3" class="text-xs text-text-muted">
                        +{{ chapter.keyItems.length - 3 }}
                      </span>
                    </div>
                  </div>
                  
                  <!-- Expand Button -->
                  <button class="p-2 rounded-lg glass-card text-text-muted hover:text-accent-gold transition-colors">
                    <ChevronDown 
                      class="w-5 h-5 transition-transform duration-300"
                      :class="{ 'rotate-180': expandedChapter === chapter.id }"
                    />
                  </button>
                </div>
              </div>
              
              <!-- Expanded Details -->
              <div 
                v-if="expandedChapter === chapter.id"
                class="border-t border-white/5 animate-scale-in"
              >
                <div class="p-5 space-y-4">
                  <!-- Steps -->
                  <div>
                    <h4 class="text-sm font-bold text-accent-gold mb-3 flex items-center gap-2">
                      <Target class="w-4 h-4" />
                      主要流程
                    </h4>
                    <div class="space-y-2">
                      <div
                        v-for="(step, idx) in chapter.steps"
                        :key="step.id"
                        class="flex items-start gap-3 p-3 rounded-xl bg-bg-primary/50"
                      >
                        <div class="w-6 h-6 rounded-full bg-accent-gold/20 text-accent-gold flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {{ idx + 1 }}
                        </div>
                        <div class="flex-1">
                          <div class="font-medium text-text-primary text-sm">{{ step.title }}</div>
                          <div class="text-xs text-text-secondary mt-1">{{ step.action }}</div>
                          <div v-if="step.items?.length" class="flex flex-wrap gap-1 mt-2">
                            <span
                              v-for="item in step.items"
                              :key="item"
                              class="px-1.5 py-0.5 rounded bg-green-500/10 text-green-400 text-xs"
                            >
                              {{ item }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <!-- Boss Info -->
                  <div v-if="chapter.boss" class="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                        <Skull class="w-5 h-5 text-red-400" />
                      </div>
                      <div>
                        <div class="text-sm font-bold text-red-400">Boss战</div>
                        <div class="text-lg font-display text-text-primary">{{ chapter.boss.nameCn }}</div>
                        <div class="text-xs text-text-muted">{{ chapter.boss.name }}</div>
                      </div>
                    </div>
                  </div>
                  
                  <!-- Action Button -->
                  <button
                    @click="goToChapter(chapter.chapter)"
                    class="w-full py-3 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-xl text-bg-primary font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-amber-500/30 transition-all"
                  >
                    <span>查看详细攻略</span>
                    <ChevronRight class="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Timeline connector */
.timeline-connector {
  position: relative;
}

.timeline-connector::before {
  content: '';
  position: absolute;
  left: 28px;
  top: 64px;
  bottom: -24px;
  width: 2px;
  background: linear-gradient(to bottom, v-bind('getRegionConfig(chapter.region).color'), transparent);
  opacity: 0.3;
}
</style>