<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  BookOpen, Skull, Puzzle, ScrollText, Sword, Gem, ToyBrick, Map,
  ArrowRight, Sparkles, Target, Shield, Zap, Flame
} from 'lucide-vue-next'
import { getChapterCount } from '../data/chapters.js'
import { requests } from '../data/requests.js'
import { weapons } from '../data/weapons.js'
import { treasures } from '../data/treasures.js'
import { bosses } from '../data/bosses.js'

const router = useRouter()

// Statistics with animation
const stats = ref([
  { label: '章节', value: 0, target: 16, icon: BookOpen, color: 'from-blue-500 to-cyan-500' },
  { label: 'Boss', value: 0, target: bosses.length, icon: Skull, color: 'from-red-500 to-rose-500' },
  { label: '请求', value: 0, target: requests.length, icon: ScrollText, color: 'from-amber-500 to-yellow-500' },
  { label: '武器', value: 0, target: weapons.length, icon: Sword, color: 'from-orange-500 to-red-500' },
  { label: '宝藏', value: 0, target: treasures.length, icon: Gem, color: 'from-emerald-500 to-teal-500' },
  { label: '谜题', value: 0, target: 15, icon: Puzzle, color: 'from-purple-500 to-violet-500' },
  { label: '人偶', value: 0, target: 16, icon: ToyBrick, color: 'from-pink-500 to-rose-500' }
])

// Animate numbers on mount
onMounted(() => {
  stats.value.forEach((stat, index) => {
    setTimeout(() => {
      const duration = 1500
      const steps = 60
      const increment = stat.target / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= stat.target) {
          stat.value = stat.target
          clearInterval(timer)
        } else {
          stat.value = Math.floor(current)
        }
      }, duration / steps)
    }, index * 100)
  })
})

// Navigation cards with enhanced design
const navCards = [
  { path: '/flow', name: '流程图', desc: '完整故事线', icon: Map, color: 'from-indigo-600 via-indigo-500 to-purple-500', glow: 'shadow-indigo-500/50' },
  { path: '/chapters', name: '章节攻略', desc: '16章完整流程', icon: BookOpen, color: 'from-blue-600 via-blue-500 to-cyan-500', glow: 'shadow-blue-500/50' },
  { path: '/bosses', name: 'Boss战', desc: '弱点与策略', icon: Skull, color: 'from-red-600 via-red-500 to-rose-500', glow: 'shadow-red-500/50' },
  { path: '/puzzles', name: '谜题解析', desc: '全谜题解法', icon: Puzzle, color: 'from-purple-600 via-purple-500 to-violet-500', glow: 'shadow-purple-500/50' },
  { path: '/requests', name: '商人请求', desc: '支线任务', icon: ScrollText, color: 'from-amber-600 via-amber-500 to-yellow-500', glow: 'shadow-amber-500/50' },
  { path: '/weapons', name: '武器库', desc: '29种武器', icon: Sword, color: 'from-orange-600 via-orange-500 to-red-500', glow: 'shadow-orange-500/50' },
  { path: '/treasures', name: '宝藏收集', desc: '93种宝藏', icon: Gem, color: 'from-emerald-600 via-emerald-500 to-teal-500', glow: 'shadow-emerald-500/50' },
  { path: '/dolls', name: '人偶收集', desc: '16个Castellan', icon: ToyBrick, color: 'from-pink-600 via-pink-500 to-rose-500', glow: 'shadow-pink-500/50' }
]

// Features
const features = [
  { icon: Target, title: '精准定位', desc: '每个宝藏、每个武器的精确位置标注' },
  { icon: Shield, title: '完整攻略', desc: '从新手到专家，全流程详细指导' },
  { icon: Zap, title: '实时更新', desc: '基于最新版本，确保信息准确' },
  { icon: Flame, title: '专业策略', desc: '最有效的战斗策略和速通技巧' }
]
</script>

<template>
  <div class="min-h-screen bg-bg-primary overflow-x-hidden">
    <!-- Hero Section with Rich Visuals -->
    <section class="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <!-- Animated Background -->
      <div class="absolute inset-0">
        <!-- Base gradient -->
        <div class="absolute inset-0 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary" />
        
        <!-- Animated mesh gradient -->
        <div class="absolute inset-0 animate-gradient-move opacity-30"
             style="background: radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%),
                    radial-gradient(circle at 80% 80%, rgba(45, 90, 74, 0.15) 0%, transparent 50%),
                    radial-gradient(circle at 40% 20%, rgba(212, 175, 55, 0.1) 0%, transparent 50%);" />
        
        <!-- Floating orbs -->
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl animate-float" />
        <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-green/10 rounded-full blur-3xl animate-float" style="animation-delay: -1.5s;" />
        <div class="absolute top-1/2 right-1/3 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl animate-float" style="animation-delay: -3s;" />
      </div>
      
      <!-- Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 animate-fade-in-up">
          <Sparkles class="w-4 h-4 text-accent-gold" />
          <span class="text-sm text-text-secondary">RE4 Remake 2023</span>
        </div>
        
        <!-- Main Title -->
        <h1 class="font-creepster text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-gradient-gold mb-6 animate-fade-in-up stagger-1 tracking-wider">
          生化危机4
        </h1>
        <div class="text-3xl sm:text-4xl md:text-5xl font-display text-accent-green-light mb-8 animate-fade-in-up stagger-2">
          重制版 <span class="text-accent-gold">攻略指南</span>
        </div>
        
        <!-- Description -->
        <p class="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up stagger-3">
          终极生化危机4重制版攻略宝典<br/>
          <span class="text-accent-gold">章节详解</span> · 
          <span class="text-accent-green">BOSS攻略</span> · 
          <span class="text-amber-400">宝藏收集</span> · 
          <span class="text-purple-400">武器图鉴</span>
        </p>
        
        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up stagger-4">
          <button
            @click="router.push('/chapters')"
            class="group relative px-8 py-4 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 rounded-2xl font-display text-bg-primary text-lg font-bold overflow-hidden transition-all duration-300 shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105"
          >
            <span class="relative z-10 flex items-center gap-2">
              开始攻略
              <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div class="absolute inset-0 bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          
          <button
            @click="router.push('/treasures')"
            class="group px-8 py-4 glass-card border border-accent-green/30 rounded-2xl font-display text-accent-green text-lg font-bold hover:bg-accent-green/10 hover:border-accent-green/50 transition-all duration-300"
          >
            <span class="flex items-center gap-2">
              <Gem class="w-5 h-5" />
              宝藏收集
            </span>
          </button>
        </div>
      </div>
      
      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div class="w-6 h-10 rounded-full border-2 border-accent-gold/30 flex items-start justify-center p-2">
          <div class="w-1 h-2 bg-accent-gold rounded-full animate-pulse" />
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20 relative">
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-bg-secondary/30 to-transparent" />
      
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-display text-text-primary mb-4">
            攻略内容 <span class="text-gradient-gold">概览</span>
          </h2>
          <p class="text-text-secondary">全面的数据覆盖，助您完美通关</p>
        </div>
        
        <!-- Stats Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          <div
            v-for="(stat, index) in stats"
            :key="stat.label"
            class="group relative glass-card rounded-2xl p-6 text-center card-lift overflow-hidden"
            :class="`stagger-${index + 1}`"
          >
            <!-- Glow effect -->
            <div class="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-20 transition-opacity duration-500" :class="stat.color" />
            
            <!-- Icon -->
            <div class="relative mb-4">
              <div class="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br flex items-center justify-center" :class="stat.color">
                <component :is="stat.icon" class="w-6 h-6 text-white" />
              </div>
            </div>
            
            <!-- Number -->
            <div class="relative text-4xl md:text-5xl font-display text-gradient-gold mb-1">
              {{ stat.value }}
            </div>
            
            <!-- Label -->
            <div class="relative text-text-secondary font-medium">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Navigation Cards Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-display text-text-primary mb-4">
            快速 <span class="text-gradient-gold">导航</span>
          </h2>
          <p class="text-text-secondary">一键直达您需要的内容</p>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <router-link
            v-for="(card, index) in navCards"
            :key="card.path"
            :to="card.path"
            class="group relative glass-card rounded-2xl p-6 overflow-hidden card-lift"
            :class="`stagger-${(index % 5) + 1}`"
          >
            <!-- Background gradient on hover -->
            <div class="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500" :class="card.color" />
            
            <!-- Glow -->
            <div class="absolute -inset-px bg-gradient-to-br opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-xl" :class="card.color" />
            
            <div class="relative">
              <!-- Icon -->
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" :class="[card.color, card.glow]">
                <component :is="card.icon" class="w-7 h-7 text-white" />
              </div>
              
              <!-- Content -->
              <h3 class="text-xl font-display text-text-primary mb-1 group-hover:text-accent-gold transition-colors">
                {{ card.name }}
              </h3>
              <p class="text-sm text-text-muted">{{ card.desc }}</p>
              
              <!-- Arrow -->
              <div class="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                <ArrowRight class="w-5 h-5 text-accent-gold" />
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 relative">
      <div class="absolute inset-0 bg-gradient-to-b from-bg-secondary/20 via-transparent to-bg-secondary/20" />
      
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-display text-text-primary mb-4">
            为什么选择 <span class="text-gradient-gold">我们</span>
          </h2>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(feature, index) in features"
            :key="feature.title"
            class="glass-card rounded-2xl p-6 text-center card-lift"
          >
            <div class="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-accent-gold/20 to-accent-gold/5 flex items-center justify-center mb-4 border border-accent-gold/20">
              <component :is="feature.icon" class="w-8 h-8 text-accent-gold" />
            </div>
            <h3 class="text-lg font-display text-text-primary mb-2">{{ feature.title }}</h3>
            <p class="text-sm text-text-secondary">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer CTA -->
    <section class="py-20 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-accent-gold/5 via-transparent to-accent-gold/5" />
      
      <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-display text-text-primary mb-6">
          准备好开始您的 <span class="text-gradient-gold">冒险</span> 了吗？
        </h2>
        <p class="text-text-secondary mb-8 max-w-2xl mx-auto">
          无论您是新手还是老玩家，这里都有您需要的一切攻略信息
        </p>
        <button
          @click="router.push('/chapters')"
          class="group px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl font-display text-bg-primary text-lg font-bold shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105 transition-all duration-300"
        >
          <span class="flex items-center gap-2">
            立即开始
            <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>
    </section>

    <!-- Copyright Footer -->
    <footer class="bg-bg-secondary border-t border-white/5 py-6 w-full">
      <div class="max-w-7xl mx-auto px-4 text-center overflow-hidden">
        <p class="text-text-muted text-sm">
          仅供学习交流使用，版权归 Capcom 所有
        </p>
        <p class="text-text-muted/60 text-xs mt-2">
          Resident Evil is a trademark of Capcom Co., Ltd.
        </p>
      </div>
    </footer>
  </div>
</template>