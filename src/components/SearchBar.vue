<script setup>
import { ref, computed } from 'vue'
import { Search } from 'lucide-vue-next'

const searchQuery = ref('')
const isFocused = ref(false)

// Placeholder search results - will integrate with Fuse.js later
const searchResults = computed(() => {
  if (!searchQuery.value.trim()) return []
  // Return empty array for now - will be implemented with actual data
  return []
})
</script>

<template>
  <div class="relative">
    <div 
      class="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border transition-all duration-200"
      :class="isFocused ? 'border-accent-gold/50 ring-1 ring-accent-gold/30' : 'border-white/10'"
    >
      <Search class="w-4 h-4 text-text-muted" />
      <input
        v-model="searchQuery"
        type="text"
        placeholder="搜索..."
        class="w-full bg-transparent text-sm text-text-primary placeholder-text-muted outline-none"
        @focus="isFocused = true"
        @blur="isFocused = false"
      />
    </div>

    <!-- Search Results Dropdown -->
    <div
      v-if="searchResults.length > 0"
      class="absolute top-full left-0 right-0 mt-2 py-2 bg-bg-secondary rounded-lg border border-accent-gold/20 shadow-lg"
    >
      <div
        v-for="result in searchResults"
        :key="result.id"
        class="px-3 py-2 hover:bg-white/5 cursor-pointer"
      >
        <div class="text-sm text-text-primary">{{ result.name }}</div>
        <div class="text-xs text-text-muted">{{ result.type }}</div>
      </div>
    </div>
  </div>
</template>