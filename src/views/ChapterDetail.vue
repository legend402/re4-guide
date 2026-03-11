<template>
  <div v-if="currentChapter" class="min-h-screen bg-bg-primary text-text-primary pb-20">
    <!-- Navigation -->
    <div class="sticky top-16 z-40 bg-bg-primary/95 backdrop-blur-md border-b border-white/5">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <router-link
            :to="{ name: 'Chapters', params: { region: currentChapter.region } }"
            class="flex items-center gap-2 text-text-secondary hover:text-accent-gold transition-colors"
          >
            <ArrowLeft class="w-4 h-4" />
            <span class="text-sm font-display">返回章节列表</span>
          </router-link>

          <div class="flex items-center gap-2">
            <router-link
              v-if="prevChapter"
              :to="{ name: 'ChapterDetail', params: { chapterNum: prevChapter } }"
              class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-secondary text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors text-sm"
            >
              <ArrowLeft class="w-3 h-3" />
              <span>上一章</span>
            </router-link>

            <router-link
              v-if="nextChapter"
              :to="{ name: 'ChapterDetail', params: { chapterNum: nextChapter } }"
              class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-secondary text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors text-sm"
            >
              <span>下一章</span>
              <ArrowRight class="w-3 h-3" />
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Chapter Header -->
      <div class="mb-8">
        <div class="flex items-center gap-3 mb-4">
          <span class="text-6xl font-display text-accent-gold/20">0{{ currentChapter.chapter }}</span>
          <div>
            <h1 class="text-3xl sm:text-4xl font-display text-accent-gold">
              {{ currentChapter.title }}
            </h1>
            <p class="text-text-muted">{{ currentChapter.titleEn }}</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-4 text-sm">
          <span class="px-3 py-1 rounded-full bg-bg-secondary text-text-secondary border border-white/10">
            区域: {{ getRegionById(currentChapter.region).name }}
          </span>
          <span class="px-3 py-1 rounded-full bg-bg-secondary text-text-secondary border border-white/10">
            {{ currentChapter.location }}
          </span>
        </div>
      </div>

      <!-- Description -->
      <div class="mb-8 p-5 rounded-xl bg-bg-secondary border border-white/5">
        <h2 class="text-lg font-display text-text-primary mb-2">章节概述</h2>
        <p class="text-text-secondary leading-relaxed">
          {{ currentChapter.description }}
        </p>
      </div>

      <!-- Objectives -->
      <div class="mb-8">
        <h2 class="text-xl font-display text-accent-gold mb-4 flex items-center gap-2">
          <Target class="w-5 h-5" />
          目标
        </h2>
        <ul class="space-y-2">
          <li v-for="(obj, index) in currentChapter.objectives" :key="index" class="flex items-start gap-3 text-text-secondary">
            <span class="flex-shrink-0 w-6 h-6 rounded-full bg-accent-gold/20 text-accent-gold text-sm flex items-center justify-center font-display">
              {{ index + 1 }}
            </span>
            <span>{{ obj }}</span>
          </li>
        </ul>
      </div>

      <!-- Key Items -->
      <div class="mb-8">
        <h2 class="text-xl font-display text-accent-gold mb-4 flex items-center gap-2">
          <Gem class="w-5 h-5" />
          关键道具
        </h2>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="item in currentChapter.keyItems"
            :key="item"
            class="px-3 py-1.5 rounded-lg bg-bg-secondary text-text-secondary border border-white/10"
          >
            {{ item }}
          </span>
        </div>
      </div>

      <!-- Enemies -->
      <div class="mb-8">
        <h2 class="text-xl font-display text-accent-gold mb-4 flex items-center gap-2">
          <Skull class="w-5 h-5" />
          敌人
        </h2>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="enemy in currentChapter.enemies"
            :key="enemy"
            class="px-3 py-1.5 rounded-lg bg-bg-secondary text-text-secondary border border-white/10"
          >
            {{ enemy }}
          </span>
        </div>
      </div>

      <!-- Bosses -->
      <div v-if="currentChapter.bosses.length > 0" class="mb-8">
        <h2 class="text-xl font-display text-accent-gold mb-4 flex items-center gap-2">
          <Crosshair class="w-5 h-5" />
          Boss
        </h2>
        <div class="flex flex-wrap gap-2">
          <router-link
            v-for="boss in currentChapter.bosses"
            :key="boss"
            :to="{ name: 'Bosses' }"
            class="px-3 py-1.5 rounded-lg bg-bg-secondary text-accent-gold border border-accent-gold/20 hover:bg-accent-gold/10 transition-colors"
          >
            {{ boss }}
          </router-link>
        </div>
      </div>

      <!-- Puzzles -->
      <div v-if="currentChapter.puzzles.length > 0" class="mb-8">
        <h2 class="text-xl font-display text-accent-gold mb-4 flex items-center gap-2">
          <Puzzle class="w-5 h-5" />
          谜题
        </h2>
        <div class="flex flex-wrap gap-2">
          <router-link
            v-for="puzzle in currentChapter.puzzles"
            :key="puzzle"
            :to="{ name: 'Puzzles' }"
            class="px-3 py-1.5 rounded-lg bg-bg-secondary text-text-secondary border border-white/10 hover:border-accent-gold/50 hover:text-text-primary transition-colors"
          >
            {{ puzzle }}
          </router-link>
        </div>
      </div>

      <!-- Tips -->
      <div class="mb-8 p-5 rounded-xl bg-bg-secondary border border-white/5">
        <h2 class="text-xl font-display text-accent-gold mb-2 flex items-center gap-2">
          <Lightbulb class="w-5 h-5" />
          游戏提示
        </h2>
        <p class="text-text-secondary">{{ currentChapter.tips }}</p>
      </div>

      <!-- Detailed Steps -->
      <div class="mb-8">
        <h2 class="text-xl font-display text-accent-gold mb-4 flex items-center gap-2">
          <ListTodo class="w-5 h-5" />
          详细步骤
        </h2>
        <div class="space-y-3">
          <div
            v-for="(step, index) in currentChapter.detailedSteps"
            :key="index"
            class="flex items-start gap-3 p-4 rounded-lg bg-bg-secondary border border-white/5 hover:border-accent-gold/30 transition-colors"
          >
            <span class="flex-shrink-0 w-8 h-8 rounded-lg bg-accent-gold text-bg-primary flex items-center justify-center font-display font-bold">
              {{ index + 1 }}
            </span>
            <p class="text-text-secondary leading-relaxed pt-0.5">{{ step }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { chapters, regions, getChapterByNumber, getChapterById, getRegionById } from '../data/chapters.js'
import {
  ArrowLeft,
  ArrowRight,
  Target,
  Gem,
  Skull,
  Crosshair,
  Puzzle,
  Lightbulb,
  ListTodo
} from 'lucide-vue-next'

const route = useRoute()
const chapterNum = computed(() => parseInt(route.params.chapterNum))
const currentChapter = computed(() => {
  const num = chapterNum.value
  if (!num || num < 1 || num > 16) return null
  return getChapterByNumber(num)
})

const prevChapter = computed(() => {
  const num = chapterNum.value
  return num > 1 ? num - 1 : null
})

const nextChapter = computed(() => {
  const num = chapterNum.value
  if (num < 16) {
    const nextNum = num + 1
    const chapter = getChapterByNumber(nextNum)
    return chapter ? nextNum : null
  }
  return null
})

onMounted(() => {
  window.scrollTo(0, 0)
})
</script>
