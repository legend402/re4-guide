<template>
  <div class="min-h-screen bg-bg-primary text-text-primary">
    <!-- Header -->
    <div class="bg-bg-secondary border-b border-gold-700/30">
      <div class="max-w-7xl mx-auto px-4 py-6">
        <h1 class="text-4xl md:text-5xl font-display text-gold-400 mb-2">商人的请求</h1>
        <p class="text-text-secondary text-lg">生化危机4重制版 - 19个可选任务</p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Filters -->
      <div class="bg-bg-secondary rounded-lg p-6 mb-8 border border-gold-700/20">
        <div class="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <!-- Category Filter -->
          <div class="flex-1 w-full md:w-auto">
            <label class="block text-gold-400 font-display mb-2 text-sm">类别筛选</label>
            <div class="flex gap-2 flex-wrap">
              <button
                v-for="category in requestCategories"
                :key="category.id"
                @click="selectedCategory = category.id"
                :class="[
                  'px-4 py-2 rounded font-body transition-all duration-200 border',
                  selectedCategory === category.id
                    ? 'bg-gold-900/30 border-gold-500 text-gold-400'
                    : 'bg-transparent border-gold-700/30 text-text-secondary hover:border-gold-500/50'
                ]"
              >
                {{ category.name }}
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

      <!-- Summary Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div class="glass-card rounded-xl p-4 border border-accent-gold/20 animate-fade-in-up">
          <p class="text-text-secondary text-sm font-display">总任务数</p>
          <p class="text-2xl font-display text-gradient-gold">{{ totalRequests }}</p>
        </div>
        <div class="glass-card rounded-xl p-4 border border-accent-green/20 animate-fade-in-up stagger-2">
          <p class="text-text-secondary text-sm font-display">奖励尖晶石</p>
          <p class="text-2xl font-display text-accent-green">{{ totalSpinels }} Spinel</p>
        </div>
        <div class="glass-card rounded-xl p-4 border border-accent-gold/20 animate-fade-in-up stagger-3">
          <p class="text-text-secondary text-sm font-display">显示数量</p>
          <p class="text-2xl font-display text-accent-gold">{{ filteredRequests.length }}</p>
        </div>
      </div>

      <!-- Request Chapters -->
      <div class="space-y-8">
        <div
          v-for="(chapter, idx) in sortedChapters"
          :key="chapter.number"
          class="glass-card rounded-xl border border-accent-gold/20 overflow-hidden animate-fade-in-up stagger-1"
          :style="{ animationDelay: `${idx * 0.1}s` }"
        >
          <!-- Chapter Header -->
          <div class="p-6 border-b border-accent-gold/10 bg-gradient-to-r from-accent-gold/5 to-transparent">
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-2xl font-display text-gradient-gold">
                  第 {{ chapter.number }} 章 {{ chapter.title }}
                </h2>
                <p class="text-text-secondary text-sm mt-1">{{ chapter.subtitle }}</p>
              </div>
              <div class="flex items-center gap-4 text-sm text-text-muted">
                <span class="flex items-center gap-1">
                  <span class="w-2 h-2 rounded-full bg-accent-gold animate-pulse"></span>
                  {{ chapter.requests.length }} 个任务
                </span>
                <span class="text-accent-green font-display">{{ chapter.totalSpinels }} Spinel</span>
              </div>
            </div>
          </div>

          <!-- Request Cards Grid -->
          <div class="p-6">
            <div
              v-for="request in chapter.requests"
              :key="request.id"
              class="glass-strong rounded-lg border border-accent-gold/15 mb-4 overflow-hidden hover:border-accent-gold/50 transition-all duration-300"
            >
              <!-- Request Header -->
              <div class="p-5">
                <div class="flex items-start justify-between mb-3">
                  <div class="flex-1">
                    <h3 class="text-xl font-display text-gradient-gold">{{ request.name }}</h3>
                    <p class="text-text-secondary text-sm mt-1">{{ request.nameCn }}</p>
                  </div>
                  <span
                    :class="[
                      'px-3 py-1 rounded text-sm font-body whitespace-nowrap',
                      getCategoryColor(request.id)
                    ]"
                  >
                    {{ getCategoryName(request.id) }}
                  </span>
                </div>

                <!-- Location -->
                <div class="flex items-center gap-2 text-sm text-text-secondary mb-2">
                  <span class="text-accent-gold">📍</span>
                  <span>{{ request.location }}</span>
                  <span class="text-text-muted">|</span>
                  <span>{{ request.locationCn }}</span>
                </div>

                <!-- Objective -->
                <div class="mb-3">
                  <h4 class="text-accent-gold text-sm font-display mb-1">目标</h4>
                  <p class="text-text-secondary text-sm">{{ request.objective }}</p>
                  <p class="text-text-secondary text-sm mt-1">{{ request.objectiveCn }}</p>
                </div>

                <!-- Reward -->
                <div class="flex items-center gap-2 mb-3">
                  <span class="text-accent-gold">✨</span>
                  <span class="text-accent-gold font-display">{{ request.reward }}</span>
                  <span class="text-text-secondary text-sm">{{ request.rewardCn }}</span>
                </div>

                <!-- Expand Button -->
                <button
                  @click="toggleDetails(request.id)"
                  :class="[
                    'w-full py-3 rounded-lg font-body transition-all duration-200 border flex items-center justify-center gap-2',
                    expandedRequests.includes(request.id)
                      ? 'bg-accent-gold/10 border-accent-gold/50 text-accent-gold'
                      : 'bg-transparent border-accent-gold/20 text-text-secondary hover:border-accent-gold/50 hover:text-accent-gold'
                  ]"
                >
                  <span>{{ expandedRequests.includes(request.id) ? '隐藏详情' : '查看详情' }}</span>
                  <svg
                    :class="[
                      'w-5 h-5 transition-transform duration-200',
                      expandedRequests.includes(request.id) ? 'rotate-180' : ''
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
              </div>

              <!-- Expanded Details -->
              <transition
                enter-active-class="transition-all duration-200 ease-out"
                enter-from-class="max-h-0 opacity-0"
                enter-to-class="max-h-96 opacity-100"
                leave-active-class="transition-all duration-200 ease-in"
                leave-from-class="max-h-96 opacity-100"
                leave-to-class="max-h-0 opacity-0"
              >
                <div
                  v-if="expandedRequests.includes(request.id)"
                  class="p-5 pt-0 border-t border-accent-gold/20"
                >
                  <!-- Tips -->
                  <div class="mb-4 glass-strong rounded-lg p-4 border border-accent-gold/20">
                    <h4 class="text-accent-gold text-sm font-display mb-2">💡 提示</h4>
                    <p class="text-text-secondary text-sm">{{ request.tips }}</p>
                    <p class="text-text-secondary text-sm mt-2">{{ request.tipsCn }}</p>
                  </div>

                  <!-- Note Location -->
                  <div class="mb-4 glass rounded-lg p-4 border border-accent-gold/20">
                    <h4 class="text-accent-gold text-sm font-display mb-2">📜 请求便条位置</h4>
                    <p class="text-text-secondary text-sm">{{ request.noteLocation }}</p>
                    <p class="text-text-secondary text-sm mt-2">{{ request.noteLocationCn }}</p>
                  </div>

                  <!-- Related Requests -->
                  <div v-if="getRelatedRequests(request.id).length > 0">
                    <h4 class="text-accent-gold text-sm font-display mb-2">🔗 相关任务</h4>
                    <div class="flex flex-wrap gap-2">
                      <button
                        v-for="related in getRelatedRequests(request.id)"
                        :key="related.id"
                        @click="filterByRelated(related.id)"
                        :class="[
                          'px-3 py-1 rounded text-sm font-body transition-all duration-200 border',
                          'bg-accent-gold/10 border-accent-gold/30 text-accent-gold hover:border-accent-gold/70'
                        ]"
                      >
                        {{ related.name }}
                      </button>
                    </div>
                  </div>
                </div>
              </transition>
            </div>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div v-if="filteredRequests.length === 0" class="text-center py-16">
        <div class="text-6xl mb-4">🔍</div>
        <h3 class="text-2xl font-display text-gold-400 mb-2">未找到匹配的任务</h3>
        <p class="text-text-secondary">
          尝试重置筛选条件，或查看所有任务
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { requests, requestCategories, getRequestsByCategory } from '../data/requests.js'
import VirtualList from '../components/VirtualList.vue'

// State
const selectedCategory = ref('all')
const expandedRequests = ref([])

// Computed
const totalRequests = computed(() => requests.length)

const totalSpinels = computed(() => {
  return requests.reduce((total, req) => {
    const match = req.reward.match(/(\d+)/)
    return total + (match ? parseInt(match[1]) : 0)
  }, 0)
})

const filteredRequests = computed(() => {
  if (selectedCategory.value === 'all') {
    return requests
  }
  return getRequestsByCategory(selectedCategory.value)
})

const sortedChapters = computed(() => {
  const chapters = {}
  filteredRequests.value.forEach(req => {
    if (!chapters[req.chapter]) {
      chapters[req.chapter] = {
        number: req.chapter,
        title: getChapterTitle(req.chapter),
        subtitle: getChapterSubtitle(req.chapter),
        requests: [],
        totalSpinels: 0
      }
    }
    chapters[req.chapter].requests.push(req)
    chapters[req.chapter].totalSpinels += parseInt(req.reward.match(/(\d+)/)[0])
  })

  return Object.values(chapters)
    .sort((a, b) => a.number - b.number)
})

// Methods
const toggleDetails = (id) => {
  const index = expandedRequests.value.indexOf(id)
  if (index > -1) {
    expandedRequests.value.splice(index, 1)
  } else {
    expandedRequests.value.push(id)
  }
}

const resetFilters = () => {
  selectedCategory.value = 'all'
  expandedRequests.value = []
}

const getCategoryName = (requestId) => {
  const category = requestCategories.find(cat => cat.requestIds.includes(requestId))
  return category ? category.name : '其他'
}

const getCategoryColor = (requestId) => {
  const category = requestCategories.find(cat => cat.requestIds.includes(requestId))
  const colors = {
    'blue-medallions': 'bg-blue-900/30 border-blue-700/30 text-blue-400',
    'pest-control': 'bg-yellow-900/30 border-yellow-700/30 text-yellow-400',
    'hunting': 'bg-red-900/30 border-red-700/30 text-red-400',
    'destruction': 'bg-purple-900/30 border-purple-700/30 text-purple-400',
    'collection': 'bg-green-900/30 border-green-700/30 text-green-400'
  }
  return colors[category?.id] || 'bg-gray-900/30 border-gray-700/30 text-gray-400'
}

const getChapterTitle = (chapterNum) => {
  const titles = {
    1: '村庄区域',
    2: '村庄区域',
    3: '村庄区域',
    4: '村庄区域',
    5: '村庄区域',
    6: '海岛区域',
    7: '城堡区域',
    8: '城堡区域',
    9: '城堡区域',
    10: '城堡区域',
    11: '城堡区域',
    12: '城堡区域',
    13: '海岛区域',
    14: '海岛区域',
    15: '海岛区域'
  }
  return titles[chapterNum] || `第${chapterNum}章`
}

const getChapterSubtitle = (chapterNum) => {
  const subtitles = {
    1: '村庄外围',
    2: '废弃工厂',
    3: '镇公所、教堂与养鱼场',
    4: '湖泊区域',
    5: '村长宅邸',
    6: '海岛营地',
    7: '城堡大门',
    8: '城堡庭院',
    9: '城堡大厅与图书馆',
    10: '陵墓',
    11: '蜂巢',
    12: '城堡庭院',
    13: '灯塔',
    14: '废弃物处理厂',
    15: '悬崖遗迹'
  }
  return subtitles[chapterNum] || ''
}

const getRelatedRequests = (currentId) => {
  const category = requestCategories.find(cat => cat.requestIds.includes(currentId))
  if (!category) return []

  const related = []
  category.requestIds.forEach(reqId => {
    if (reqId !== currentId) {
      const relatedReq = requests.find(req => req.id === reqId)
      if (relatedReq) {
        related.push(relatedReq)
      }
    }
  })
  return related
}

const filterByRelated = (categoryId) => {
  selectedCategory.value = categoryId
}
</script>

<style scoped>
/* Use design system classes */
.glass {
  background: rgba(26, 26, 46, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(212, 175, 55, 0.1);
}

.glass-strong {
  background: rgba(26, 26, 46, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.glass-card {
  background: linear-gradient(
    135deg,
    rgba(26, 26, 46, 0.9) 0%,
    rgba(15, 15, 35, 0.95) 100%
  );
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(212, 175, 55, 0.15);
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.3),
    0 2px 4px -1px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(212, 175, 55, 0.05);
}

/* Custom scrollbar for expanded details */
.max-h-96 {
  overflow-y: auto;
}

.max-h-96::-webkit-scrollbar {
  width: 6px;
}

.max-h-96::-webkit-scrollbar-track {
  background: rgba(15, 15, 35, 0.5);
  border-radius: 3px;
}

.max-h-96::-webkit-scrollbar-thumb {
  background: rgba(212, 175, 55, 0.6);
  border-radius: 3px;
}

.max-h-96::-webkit-scrollbar-thumb:hover {
  background: rgba(212, 175, 55, 0.8);
}
</style>
