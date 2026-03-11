<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { 
  Home, 
  BookOpen, 
  Skull, 
  Puzzle, 
  ScrollText,
  Sword,
  Gem,
  ToyBrick,
  Map,
  Menu,
  X
} from 'lucide-vue-next'
import SearchBar from './SearchBar.vue'

const route = useRoute()
const mobileMenuOpen = ref(false)

const navItems = [
  { path: '/', name: '首页', icon: Home },
  { path: '/flow', name: '流程', icon: Map },
  { path: '/chapters', name: '章节', icon: BookOpen },
  { path: '/bosses', name: 'Boss', icon: Skull },
  { path: '/puzzles', name: '谜题', icon: Puzzle },
  { path: '/requests', name: '请求', icon: ScrollText },
  { path: '/weapons', name: '武器', icon: Sword },
  { path: '/treasures', name: '宝藏', icon: Gem },
  { path: '/dolls', name: '人偶', icon: ToyBrick },
]

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-bg-primary/95 backdrop-blur-md border-b border-accent-gold/20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-2">
          <span class="text-2xl font-creepster text-accent-gold">RE4</span>
          <span class="hidden sm:block text-lg font-display text-text-primary">攻略指南</span>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center gap-1">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            :class="isActive(item.path) 
              ? 'bg-accent-gold/20 text-accent-gold' 
              : 'text-text-secondary hover:text-text-primary hover:bg-white/5'"
          >
            <component :is="item.icon" class="w-4 h-4" />
            <span>{{ item.name }}</span>
          </router-link>
        </div>

        <!-- Search Bar -->
        <div class="hidden md:block w-48">
          <SearchBar />
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="lg:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5"
        >
          <Menu v-if="!mobileMenuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div
      v-show="mobileMenuOpen"
      class="lg:hidden bg-bg-secondary border-t border-accent-gold/20"
    >
      <div class="px-4 py-3 space-y-1">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          @click="mobileMenuOpen = false"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
          :class="isActive(item.path) 
            ? 'bg-accent-gold/20 text-accent-gold' 
            : 'text-text-secondary hover:text-text-primary hover:bg-white/5'"
        >
          <component :is="item.icon" class="w-5 h-5" />
          <span>{{ item.name }}</span>
        </router-link>
        <div class="pt-2 border-t border-white/10">
          <SearchBar />
        </div>
      </div>
    </div>
  </nav>
</template>