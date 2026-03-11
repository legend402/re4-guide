<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  /**
   * Data items to display
   */
  items: {
    type: Array,
    required: true
  },
  /**
   * Number of items to render at once
   */
  itemHeight: {
    type: Number,
    default: 200
  },
  /**
   * Height of the container
   */
  containerHeight: {
    type: Number,
    default: 600
  },
  /**
   * Component or template to render for each item
   */
  itemComponent: {
    type: Object,
    required: true
  },
  /**
   * Props to pass to each item
   */
  itemProps: {
    type: Function,
    default: () => (item) => ({ item })
  }
})

const scrollTop = ref(0)
const container = ref(null)
const itemRefs = ref([])

// Calculate viewport size
const viewportHeight = computed(() => {
  return props.containerHeight
})

// Calculate how many items are in viewport
const visibleCount = computed(() => {
  return Math.ceil(viewportHeight.value / props.itemHeight) + 2
})

// Get visible items based on scroll position
const visibleItems = computed(() => {
  const startIndex = Math.max(0, Math.floor(scrollTop.value / props.itemHeight) - 1)
  const endIndex = Math.min(
    props.items.length,
    startIndex + visibleCount.value + 2
  )
  return props.items.slice(startIndex, endIndex)
})

// Calculate scroll offset for rendering
const offsetY = computed(() => {
  const startIndex = Math.max(0, Math.floor(scrollTop.value / props.itemHeight) - 1)
  return startIndex * props.itemHeight
})

// Handle scroll event
const handleScroll = () => {
  if (container.value) {
    scrollTop.value = container.value.scrollTop
  }
}

// Update item refs
const updateItemRefs = (el, index) => {
  if (el) {
    itemRefs.value[index] = el
  }
}

// Calculate total height
const totalHeight = computed(() => {
  return props.items.length * props.itemHeight
})

// Initialize
onMounted(() => {
  if (container.value) {
    container.value.addEventListener('scroll', handleScroll)
  }
})

onUnmounted(() => {
  if (container.value) {
    container.value.removeEventListener('scroll', handleScroll)
  }
})

// Watch for item changes and reset refs
watch(() => props.items, () => {
  itemRefs.value = []
}, { deep: true })

// Expose methods
defineExpose({
  scrollToIndex: (index) => {
    if (itemRefs.value[index]) {
      itemRefs.value[index].scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  },
  getVisibleRange: () => {
    const startIndex = Math.floor(scrollTop.value / props.itemHeight)
    const endIndex = startIndex + visibleCount.value
    return {
      startIndex,
      endIndex
    }
  }
})
</script>

<template>
  <div
    ref="container"
    class="virtual-list"
    :style="{
      height: `${props.containerHeight}px`,
      overflowY: 'auto',
      overflowX: 'hidden',
      willChange: 'transform',
      scrollBehavior: 'smooth'
    }"
  >
    <!-- Spacer for total height -->
    <div
      class="virtual-list-spacer"
      :style="{
        height: `${totalHeight}px`,
        width: '100%',
        position: 'absolute',
        top: 0,
        left: 0
      }"
    />

    <!-- Visible items container -->
    <div
      class="virtual-list-content"
      :style="{
        position: 'absolute',
        top: `${offsetY}px`,
        width: '100%',
        transform: 'translateZ(0)'
      }"
    >
      <component
        v-for="(item, index) in visibleItems"
        :key="item.id || index"
        :is="itemComponent"
        v-bind="itemProps(item, index)"
        ref="updateItemRefs"
        class="virtual-list-item"
        :style="{
          height: `${props.itemHeight}px`
        }"
      />
    </div>
  </div>
</template>

<style scoped>
.virtual-list {
  position: relative;
}

.virtual-list-spacer {
  will-change: transform;
}

.virtual-list-content {
  will-change: transform;
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}

.virtual-list-item {
  position: relative;
  will-change: transform;
}

/* Custom scrollbar styling */
.virtual-list::-webkit-scrollbar {
  width: 8px;
}

.virtual-list::-webkit-scrollbar-track {
  background: rgba(15, 15, 35, 0.5);
  border-radius: 4px;
}

.virtual-list::-webkit-scrollbar-thumb {
  background: linear-gradient(
    180deg,
    rgba(212, 175, 55, 0.6),
    rgba(245, 158, 11, 0.6)
  );
  border-radius: 4px;
}

.virtual-list::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(
    180deg,
    rgba(212, 175, 55, 0.8),
    rgba(245, 158, 11, 0.8)
  );
}
</style>
