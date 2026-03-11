<template>
  <div class="min-h-screen bg-bg-primary text-text-primary pb-20">
    <!-- Hero Section -->
    <div class="relative overflow-hidden py-16">
      <div class="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-yellow-500/5" />
      <div class="relative max-w-7xl mx-auto px-4 text-center">
        <h1 class="text-5xl md:text-6xl font-display text-gradient-gold mb-4 animate-fade-in-up">
          商人的请求
        </h1>
        <p class="text-xl text-text-secondary animate-fade-in-up stagger-1">
          <span class="text-accent-gold font-bold">{{ totalRequests }}</span> 个支线任务，
          <span class="text-accent-green font-bold">{{ totalSpinels }}</span> 尖晶石奖励
        </p>
      </div>
    </div>

    <!-- Filters -->
    <div class="sticky top-16 z-40 bg-bg-primary/95 backdrop-blur-md border-b border-accent-gold/10 py-4">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-wrap gap-2 justify-center mb-4">
          <button
            v-for="category in requestCategories"
            :key="category.id"
            @click="selectedCategory = category.id"
            :class="[
              'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300',
              selectedCategory === category.id
                ? `bg-gradient-to-r ${getCategoryGradient(category.id)} text-white shadow-lg`
                : 'glass-card text-text-secondary hover:text-white'
            ]"
          >
            {{ category.name }}
          </button>
        </div>
        
        <div class="text-center text-sm text-text-muted">
          显示 <span class="text-accent-gold font-bold">{{ filteredRequests.length }}</span> 个任务
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Request Chapters -->
      <div class="space-y-8">
        <div
          v-for="(chapter, idx) in sortedChapters"
          :key="chapter.number"
          class="glass-card rounded-2xl border border-accent-gold/20 overflow-hidden animate-fade-in-up"
          :style="{ animationDelay: `${idx * 0.1}s` }"
        >
          <!-- Chapter Header -->
          <div class="p-6 border-b border-white/5 bg-gradient-to-r from-accent-gold/10 via-bg-secondary to-bg-primary">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-accent-gold/20 flex items-center justify-center border border-accent-gold/30">
                  <span class="text-2xl font-display text-accent-gold">{{ chapter.number }}</span>
                </div>
                <div>
                  <h2 class="text-2xl font-display text-text-primary">
                    第 {{ chapter.number }} 章
                  </h2>
                  <p class="text-text-secondary text-sm">{{ chapter.subtitle }}</p>
                </div>
              </div>
              <div class="flex items-center gap-4 text-sm">
                <span class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-primary/50 text-text-secondary">
                  <ScrollText class="w-4 h-4 text-accent-gold" />
                  {{ chapter.requests.length }} 个任务
                </span>
                <span class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent-green/20 text-accent-green font-display">
                  <Gem class="w-4 h-4" />
                  {{ chapter.totalSpinels }} Spinel
                </span>
              </div>
            </div>
          </div>

          <!-- Request Cards Grid -->
          <div class="p-6">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div
                v-for="request in chapter.requests"
                :key="request.id"
                class="group glass-card rounded-xl border border-white/5 overflow-hidden hover:border-accent-gold/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent-gold/10"
              >
                <!-- Request Header -->
                <div class="p-5">
                  <div class="flex items-start justify-between mb-3">
                    <div class="flex-1 min-w-0">
                      <h3 class="text-lg font-display text-text-primary group-hover:text-accent-gold transition-colors truncate">
                        {{ request.name }}
                      </h3>
                      <p class="text-text-secondary text-sm mt-0.5">{{ request.nameCn }}</p>
                    </div>
                    <span
                      :class="[
                        'px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap ml-3',
                        getCategoryBadgeStyle(request.id)
                      ]"
                    >
                      {{ getCategoryName(request.id) }}
                    </span>
                  </div>

                  <!-- Location -->
                  <div class="flex items-center gap-2 text-sm text-text-secondary mb-3">
                    <MapPin class="w-4 h-4 text-accent-green" />
                    <span>{{ request.location }}</span>
                    <span class="text-text-muted">|</span>
                    <span class="text-text-muted">{{ request.locationCn }}</span>
                  </div>

                  <!-- Objective -->
                  <div class="mb-3">
                    <h4 class="text-accent-gold text-xs font-display mb-1 uppercase tracking-wider">目标</h4>
                    <p class="text-text-secondary text-sm">{{ request.objective }}</p>
                    <p class="text-text-muted text-sm mt-0.5">{{ request.objectiveCn }}</p>
                  </div>

                  <!-- Reward -->
                  <div class="flex items-center gap-2 mb-4 p-2 bg-accent-gold/5 rounded-lg border border-accent-gold/20">
                    <Gem class="w-4 h-4 text-accent-gold" />
                    <span class="text-accent-gold font-display font-bold">{{ request.reward }}</span>
                    <span class="text-text-secondary text-sm">{{ request.rewardCn }}</span>
                  </div>

                  <!-- Expand Button -->
                  <button
                    @click="toggleDetails(request.id)"
                    :class="[
                      'w-full py-2.5 rounded-xl font-body transition-all duration-200 border flex items-center justify-center gap-2 text-sm',
                      expandedRequests.includes(request.id)
                        ? 'bg-accent-gold/10 border-accent-gold/50 text-accent-gold'
                        : 'bg-transparent border-white/10 text-text-secondary hover:border-accent-gold/30 hover:text-accent-gold'
                    ]"
                  >
                    <span>{{ expandedRequests.includes(request.id) ? '隐藏详情' : '查看详情' }}</span>
                    <ChevronDown
                      :class="[
                        'w-4 h-4 transition-transform duration-200',
                        expandedRequests.includes(request.id) ? 'rotate-180' : ''
                      ]"
                    />
                  </button>
                </div>

                <!-- Expanded Details -->
                <transition
                  enter-active-class="transition-all duration-200 ease-out"
                  enter-from-class="max-h-0 opacity-0"
                  enter-to-class="max-h-[500px] opacity-100"
                  leave-active-class="transition-all duration-200 ease-in"
                  leave-from-class="max-h-[500px] opacity-100"
                  leave-to-class="max-h-0 opacity-0"
                >
                  <div
                    v-if="expandedRequests.includes(request.id)"
                    class="border-t border-white/5 overflow-hidden"
                  >
                    <div class="p-5 space-y-4">
                      <!-- Tips -->
                      <div class="p-4 bg-accent-gold/5 rounded-xl border border-accent-gold/20">
                        <h4 class="text-accent-gold text-sm font-display mb-2 flex items-center gap-2">
                          <Lightbulb class="w-4 h-4" />
                          提示
                        </h4>
                        <p class="text-text-secondary text-sm">{{ request.tips }}</p>
                        <p class="text-text-muted text-sm mt-2">{{ request.tipsCn }}</p>
                      </div>

                      <!-- Note Location -->
                      <div class="p-4 bg-bg-primary rounded-xl border border-white/5">
                        <h4 class="text-text-secondary text-sm font-display mb-2 flex items-center gap-2">
                          <FileText class="w-4 h-4" />
                          请求便条位置
                        </h4>
                        <p class="text-text-secondary text-sm">{{ request.noteLocation }}</p>
                        <p class="text-text-muted text-sm mt-1">{{ request.noteLocationCn }}</p>
                      </div>

                      <!-- Related Requests -->
                      <div v-if="getRelatedRequests(request.id).length > 0">
                        <h4 class="text-accent-gold text-sm font-display mb-2 flex items-center gap-2">
                          <Link class="w-4 h-4" />
                          相关任务
                        </h4>
                        <div class="flex flex-wrap gap-2">
                          <button
                            v-for="related in getRelatedRequests(request.id)"
                            :key="related.id"
                            @click="filterByRelated(related.id)"
                            class="px-3 py-1.5 rounded-lg text-xs font-body transition-all duration-200 border bg-accent-gold/10 border-accent-gold/30 text-accent-gold hover:bg-accent-gold/20"
                          >
                            {{ related.name }}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </transition>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div v-if="filteredRequests.length === 0" class="text-center py-20">
        <div class="glass-card inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 animate-fade-in-up">
          <ScrollText class="w-12 h-12 text-text-muted" />
        </div>
        <h3 class="text-2xl font-display text-accent-gold mb-2 animate-fade-in-up stagger-1">未找到匹配的任务</h3>
        <p class="text-text-secondary animate-fade-in-up stagger-2">
          尝试重置筛选条件，或查看所有任务
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { requests, requestCategories, getRequestsByCategory } from '../data/requests.js'
import {
  ScrollText,
  Gem,
  MapPin,
  Lightbulb,
  FileText,
  Link,
  ChevronDown
} from 'lucide-vue-next'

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

const getCategoryName = (requestId) => {
  const category = requestCategories.find(cat => cat.requestIds.includes(requestId))
  return category ? category.name : '其他'
}

const getCategoryGradient = (categoryId) => {
  const gradients = {
    'all': 'from-gray-600 to-gray-700',
    'blue-medallions': 'from-blue-600 to-blue-700',
    'pest-control': 'from-yellow-600 to-amber-700',
    'hunting': 'from-red-600 to-rose-700',
    'destruction': 'from-purple-600 to-violet-700',
    'collection': 'from-green-600 to-emerald-700'
  }
  return gradients[categoryId] || 'from-gray-600 to-gray-700'
}

const getCategoryBadgeStyle = (requestId) => {
  const category = requestCategories.find(cat => cat.requestIds.includes(requestId))
  const styles = {
    'blue-medallions': 'bg-blue-900/30 border border-blue-700/30 text-blue-400',
    'pest-control': 'bg-yellow-900/30 border border-yellow-700/30 text-yellow-400',
    'hunting': 'bg-red-900/30 border border-red-700/30 text-red-400',
    'destruction': 'bg-purple-900/30 border border-purple-700/30 text-purple-400',
    'collection': 'bg-green-900/30 border border-green-700/30 text-green-400'
  }
  return styles[category?.id] || 'bg-gray-900/30 border border-gray-700/30 text-gray-400'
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
  // Find the category that contains this request
  const category = requestCategories.find(cat => cat.requestIds.includes(categoryId))
  if (category) {
    selectedCategory.value = category.id
  }
}
</script>

<style scoped>
/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.5s ease-out forwards;
}
</style>
