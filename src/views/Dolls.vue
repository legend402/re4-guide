<template>
  <div class="min-h-screen bg-bg-primary text-text-primary pb-20">
    <!-- Header Section -->
    <div class="sticky top-16 z-40 bg-bg-primary/95 backdrop-blur-md border-b border-white/5">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 class="text-3xl sm:text-4xl font-display text-accent-gold">人偶收藏</h1>
            <p class="text-text-muted text-sm mt-1">Clockwork Castellans Collection</p>
          </div>

          <!-- Progress Section -->
          <div class="flex items-center gap-4">
            <div class="flex-1 max-w-xs">
              <div class="flex items-center justify-between text-sm mb-2">
                <span class="text-text-muted">完成进度</span>
                <span class="font-display text-accent-gold">{{ foundCount }} / 16</span>
              </div>
              <div class="h-3 bg-bg-secondary rounded-full overflow-hidden border border-white/10">
                <div
                  class="h-full bg-gradient-to-r from-accent-gold to-accent-gold-light rounded-full transition-all duration-500 ease-out"
                  :style="{ width: progressPercentage + '%' }"
                />
              </div>
            </div>
            <button
              @click="resetProgress"
              class="px-4 py-2 bg-bg-secondary text-text-secondary text-sm rounded-lg border border-white/10 hover:border-accent-gold/50 hover:text-accent-gold transition-colors"
            >
              重置
            </button>
          </div>
        </div>

        <!-- Region Tabs -->
        <div class="flex items-center gap-2 mt-4 overflow-x-auto pb-2">
          <button
            v-for="region in regions"
            :key="region.id"
            @click="activeRegion = region.id"
            :class="[
              'px-4 py-2 rounded-lg font-display text-sm transition-all duration-300 whitespace-nowrap',
              activeRegion === region.id
                ? 'bg-accent-gold text-bg-primary'
                : 'bg-bg-secondary text-text-secondary border border-white/10 hover:border-accent-gold/30'
            ]"
          >
            {{ region.name }}
          </button>
        </div>
      </div>
    </div>

    <!-- Castellans Grid -->
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div v-if="filteredCastellans.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div
          v-for="castellan in filteredCastellans"
          :key="castellan.id"
          class="bg-bg-secondary/50 backdrop-blur-sm rounded-xl p-5 border border-white/5 hover:border-accent-gold/20 transition-all duration-300 hover:transform hover:scale-[1.02]"
        >
          <!-- Chapter Badge -->
          <div class="flex items-center justify-between mb-3">
            <span class="px-3 py-1 rounded-full bg-accent-gold/20 text-accent-gold text-sm font-display">
              第 {{ castellan.chapter }} 章
            </span>
            <div class="flex items-center gap-2">
              <!-- Checkbox -->
              <label
                :for="`check-${castellan.id}`"
                :class="[
                  'relative w-6 h-6 rounded-md cursor-pointer border-2 transition-all duration-200',
                  foundCastellans.includes(castellan.id)
                    ? 'bg-accent-gold border-accent-gold'
                    : 'bg-bg-primary border-white/20'
                ]"
              >
                <input
                  :id="`check-${castellan.id}`"
                  type="checkbox"
                  :checked="foundCastellans.includes(castellan.id)"
                  @change="toggleCastellan(castellan.id)"
                  class="sr-only"
                />
                <Check class="w-4 h-4 text-bg-primary" />
              </label>
            </div>
          </div>

          <!-- Location -->
          <h3 class="text-lg font-display text-text-primary mb-2">{{ castellan.location }}</h3>
          <p class="text-text-secondary text-sm mb-3">{{ castellan.locationCn }}</p>

          <!-- Description -->
          <div class="mb-3 p-3 rounded-lg bg-bg-primary/50 border border-white/5">
            <p class="text-text-secondary text-sm leading-relaxed">
              {{ castellan.descriptionCn || castellan.description }}
            </p>
          </div>

          <!-- Hint -->
          <div class="flex items-start gap-2">
            <Lightbulb class="w-4 h-4 text-accent-gold flex-shrink-0 mt-0.5" />
            <p class="text-text-muted text-sm leading-relaxed">
              {{ castellan.hintCn || castellan.hint }}
            </p>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-16">
        <ToyBrick class="w-16 h-16 text-text-muted mx-auto mb-4" />
        <h3 class="text-xl font-display text-text-primary mb-2">已全部完成!</h3>
        <p class="text-text-muted">你已收集所有16个发条人偶。</p>
      </div>
    </div>

    <!-- Reward Section -->
    <div v-if="foundCount === 16" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div class="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-accent-gold to-accent-gold-light rounded-xl shadow-2xl hover:shadow-accent-gold/50 transition-shadow duration-300">
        <Crown class="w-6 h-6 text-bg-primary" />
        <div class="text-left">
          <div class="font-display text-bg-primary text-lg">恭喜完成!</div>
          <div class="text-bg-primary/80 text-sm">已解锁原始匕首</div>
        </div>
        <ArrowRight class="w-5 h-5 text-bg-primary ml-2" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { castellans } from '../data/castellans.js'
import { Check, Lightbulb, Crown, ArrowRight, ToyBrick } from 'lucide-vue-next'

// Region definitions
const regions = [
  { id: 'village', name: '村庄 (1-6)' },
  { id: 'castle', name: '城堡 (7-12)' },
  { id: 'island', name: '岛屿 (13-16)' }
]

// State
const activeRegion = ref('village')
const foundCastellans = ref([])

// Load progress from localStorage
onMounted(() => {
  const saved = localStorage.getItem('re4-castellans')
  if (saved) {
    foundCastellans.value = JSON.parse(saved)
  }
})

// Filter castellans by region
const filteredCastellans = computed(() => {
  return castellans.filter(castellan => {
    const chapter = castellan.chapter

    if (activeRegion.value === 'village') {
      return chapter >= 1 && chapter <= 6
    } else if (activeRegion.value === 'castle') {
      return chapter >= 7 && chapter <= 12
    } else if (activeRegion.value === 'island') {
      return chapter >= 13 && chapter <= 16
    }
    return true
  })
})

// Calculate progress
const foundCount = computed(() => foundCastellans.value.length)
const progressPercentage = computed(() => (foundCount.value / 16) * 100)

// Toggle castellan found status
const toggleCastellan = (id) => {
  const index = foundCastellans.value.indexOf(id)

  if (index > -1) {
    foundCastellans.value.splice(index, 1)
  } else {
    foundCastellans.value.push(id)
  }

  // Save to localStorage
  localStorage.setItem('re4-castellans', JSON.stringify(foundCastellans.value))
}

// Reset progress
const resetProgress = () => {
  if (confirm('确定要重置进度吗？')) {
    foundCastellans.value = []
    localStorage.removeItem('re4-castellans')
  }
}
</script>

<style scoped>
/* Custom checkbox animation */
input[type="checkbox"]:checked + div svg {
  animation: checkPop 0.3s ease-out;
}

@keyframes checkPop {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}
</style>
