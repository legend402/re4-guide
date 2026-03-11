<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Fuse from 'fuse.js'
import { Search } from 'lucide-vue-next'
import { chapters } from '../data/chapters.js'
import { bosses } from '../data/bosses.js'
import { weapons } from '../data/weapons.js'
import { treasures } from '../data/treasures.js'
import { puzzles } from '../data/puzzles.js'
import { requests } from '../data/requests.js'
import { castellans } from '../data/castellans.js'

const router = useRouter()
const searchQuery = ref('')
const isFocused = ref(false)
const showResults = ref(false)

// Build searchable items from all data sources
const searchItems = computed(() => {
  const items = []

  // Chapters
  chapters.forEach(ch => {
    items.push({
      id: ch.id,
      name: ch.title,
      nameEn: ch.titleEn,
      description: ch.description,
      type: '章节',
      typeEn: 'Chapter',
      path: `/chapters/${ch.chapter}`,
      chapter: ch.chapter
    })
  })

  // Bosses
  bosses.forEach(boss => {
    items.push({
      id: boss.id,
      name: boss.nameCn,
      nameEn: boss.name,
      description: boss.descriptionCn || boss.description,
      type: 'Boss',
      typeEn: 'Boss',
      path: '/bosses'
    })
  })

  // Weapons
  weapons.forEach(weapon => {
    items.push({
      id: weapon.id,
      name: weapon.nameCn,
      nameEn: weapon.name,
      description: weapon.descriptionCn || weapon.description,
      type: '武器',
      typeEn: 'Weapon',
      path: '/weapons'
    })
  })

  // Treasures
  treasures.forEach(treasure => {
    items.push({
      id: treasure.id,
      name: treasure.nameCn,
      nameEn: treasure.name,
      description: treasure.descriptionCn || treasure.description,
      type: '宝藏',
      typeEn: 'Treasure',
      path: '/treasures'
    })
  })

  // Puzzles
  puzzles.forEach(puzzle => {
    items.push({
      id: puzzle.id,
      name: puzzle.name,
      nameEn: puzzle.nameEn,
      description: puzzle.description,
      type: '谜题',
      typeEn: 'Puzzle',
      path: '/puzzles'
    })
  })

  // Requests
  requests.forEach(req => {
    items.push({
      id: req.id,
      name: req.nameCn,
      nameEn: req.name,
      description: req.objectiveCn || req.objective,
      type: '请求',
      typeEn: 'Request',
      path: '/requests'
    })
  })

  // Castellans (Dolls)
  castellans.forEach(doll => {
    items.push({
      id: doll.id,
      name: `第 ${doll.chapter} 章人偶`,
      nameEn: `Chapter ${doll.chapter} Castellan`,
      description: doll.descriptionCn || doll.description,
      type: '人偶',
      typeEn: 'Castellan',
      path: '/dolls'
    })
  })

  return items
})

// Initialize Fuse.js
const fuseOptions = {
  keys: [
    { name: 'name', weight: 0.4 },
    { name: 'nameEn', weight: 0.3 },
    { name: 'description', weight: 0.2 },
    { name: 'type', weight: 0.1 }
  ],
  threshold: 0.4,
  includeScore: true,
  minMatchCharLength: 1
}

const fuse = computed(() => new Fuse(searchItems.value, fuseOptions))

// Search results
const searchResults = computed(() => {
  const query = searchQuery.value.trim()
  if (!query) return []
  
  const results = fuse.value.search(query)
  // Return top 8 results
  return results.slice(0, 8).map(result => result.item)
})

// Handle result click
const handleResultClick = (result) => {
  router.push(result.path)
  searchQuery.value = ''
  showResults.value = false
  isFocused.value = false
}

// Handle input focus
const handleFocus = () => {
  isFocused.value = true
  showResults.value = true
}

// Handle input blur (delayed to allow click on results)
const handleBlur = () => {
  setTimeout(() => {
    isFocused.value = false
    showResults.value = false
  }, 200)
}

// Get type color
const getTypeColor = (type) => {
  const colors = {
    '章节': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'Boss': 'bg-red-500/20 text-red-400 border-red-500/30',
    '武器': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    '宝藏': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    '谜题': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    '请求': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    '人偶': 'bg-pink-500/20 text-pink-400 border-pink-500/30'
  }
  return colors[type] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
}
</script>

<template>
  <div class="relative">
    <div 
      class="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 transition-all duration-200"
      :class="isFocused ? 'ring-1 ring-accent-gold/50' : ''"
    >
      <Search class="w-4 h-4 text-text-muted" />
      <input
        v-model="searchQuery"
        type="text"
        placeholder="搜索..."
        class="w-full bg-transparent text-sm text-text-primary placeholder-text-muted outline-none focus:outline-none"
        @focus="handleFocus"
        @blur="handleBlur"
        @keydown.enter="searchResults.length > 0 && handleResultClick(searchResults[0])"
      />
    </div>

    <!-- Search Results Dropdown -->
    <div
      v-if="showResults && searchResults.length > 0"
      class="absolute top-full left-0 right-0 mt-2 py-2 bg-bg-secondary rounded-lg border border-accent-gold/20 shadow-lg max-h-80 overflow-y-auto z-50"
    >
      <div
        v-for="result in searchResults"
        :key="result.id"
        class="px-3 py-2.5 hover:bg-white/5 cursor-pointer border-b border-white/5 last:border-0 transition-colors"
        @click="handleResultClick(result)"
      >
        <div class="flex items-center gap-2">
          <span 
            class="px-2 py-0.5 rounded text-xs font-medium border"
            :class="getTypeColor(result.type)"
          >
            {{ result.type }}
          </span>
          <span class="text-sm text-text-primary font-medium truncate">{{ result.name }}</span>
        </div>
        <div v-if="result.nameEn && result.nameEn !== result.name" class="text-xs text-text-muted mt-0.5 truncate">
          {{ result.nameEn }}
        </div>
        <div v-if="result.description" class="text-xs text-text-muted mt-1 line-clamp-1">
          {{ result.description.slice(0, 60) }}...
        </div>
      </div>
    </div>

    <!-- No Results Message -->
    <div
      v-else-if="showResults && searchQuery.trim() && searchResults.length === 0"
      class="absolute top-full left-0 right-0 mt-2 py-3 px-3 bg-bg-secondary rounded-lg border border-accent-gold/20 shadow-lg z-50"
    >
      <div class="text-sm text-text-muted text-center">
        未找到相关内容
      </div>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
