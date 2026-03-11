<template>
  <div class="min-h-screen bg-bg-primary text-text-primary pb-20">
    <!-- Header -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 class="text-4xl sm:text-5xl font-display text-accent-gold mb-4">章节攻略</h1>
      <p class="text-text-muted text-lg max-w-2xl">
        完整的16章攻略，分为三个主要区域：村庄、城堡和岛屿
      </p>
    </div>

    <!-- Region Tabs -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
      <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button
          v-for="region in regions"
          :key="region.id"
          @click="activeRegion = region.id"
          class="flex-shrink-0 px-5 py-2.5 rounded-lg font-display text-sm transition-all duration-200 border"
          :class="activeRegion === region.id
            ? 'bg-accent-gold text-bg-primary border-accent-gold'
            : 'bg-bg-secondary text-text-secondary border-white/10 hover:border-accent-gold/50 hover:text-text-primary'"
        >
          {{ region.name }}
        </button>
      </div>
    </div>

    <!-- Chapters Grid -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        v-for="region in filteredRegions"
        :key="region.id"
        class="mb-12"
      >
        <!-- Region Header -->
        <div class="flex items-center gap-3 mb-6">
          <div class="w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-display"
               :style="{ backgroundColor: region.color + '20', color: region.color }">
            {{ region.chapters[0] }}
          </div>
          <div>
            <h2 class="text-2xl font-display text-text-primary">{{ region.name }}</h2>
            <p class="text-text-muted text-sm">{{ region.description }}</p>
          </div>
        </div>

        <!-- Chapters List -->
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <router-link
            v-for="chapter in region.chapters"
            :key="chapter"
            :to="{ name: 'ChapterDetail', params: { chapterNum: chapter } }"
            class="group block p-5 rounded-xl bg-bg-secondary border border-white/5 hover:border-accent-gold/30 transition-all duration-200 hover:shadow-lg hover:shadow-accent-gold/10"
          >
            <div class="flex items-start justify-between mb-3">
              <span class="text-lg font-display text-accent-gold">第{{ chapter }}章</span>
              <ArrowRight class="w-4 h-4 text-accent-gold opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 class="text-lg font-display text-text-primary mb-2">{{ getChapterByNumber(chapter).title }}</h3>
            <p class="text-text-muted text-sm mb-3">{{ getChapterByNumber(chapter).location }}</p>
            <p class="text-text-secondary text-sm line-clamp-2">{{ getChapterByNumber(chapter).description }}</p>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { regions, chapters, getChapterByNumber } from '../data/chapters.js'
import { ArrowRight } from 'lucide-vue-next'

const activeRegion = ref('village')

const filteredRegions = computed(() => {
  return regions.filter(r => r.id === activeRegion.value.value || activeRegion.value === r.id)
})
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
