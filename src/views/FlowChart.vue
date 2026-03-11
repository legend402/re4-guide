<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { VueFlow, Panel } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { storyFlow, regions } from '../data/storyFlow.js'
import { 
  Map, 
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Info,
  Skull
} from 'lucide-vue-next'

const router = useRouter()

// Static data to prevent reactivity issues
const nodes = [
  { id: 'ch-1', position: { x: 50, y: 80 }, data: { chapter: storyFlow[0], region: regions[0], isBoss: false } },
  { id: 'ch-2', position: { x: 330, y: 80 }, data: { chapter: storyFlow[1], region: regions[0], isBoss: false } },
  { id: 'ch-3', position: { x: 610, y: 80 }, data: { chapter: storyFlow[2], region: regions[0], isBoss: true } },
  { id: 'ch-4', position: { x: 890, y: 80 }, data: { chapter: storyFlow[3], region: regions[0], isBoss: true } },
  { id: 'ch-5', position: { x: 1170, y: 80 }, data: { chapter: storyFlow[4], region: regions[0], isBoss: false } },
  { id: 'ch-6', position: { x: 1450, y: 80 }, data: { chapter: storyFlow[5], region: regions[0], isBoss: true } },
  { id: 'ch-7', position: { x: 50, y: 430 }, data: { chapter: storyFlow[6], region: regions[1], isBoss: false } },
  { id: 'ch-8', position: { x: 330, y: 430 }, data: { chapter: storyFlow[7], region: regions[1], isBoss: false } },
  { id: 'ch-9', position: { x: 610, y: 430 }, data: { chapter: storyFlow[8], region: regions[1], isBoss: true } },
  { id: 'ch-10', position: { x: 890, y: 430 }, data: { chapter: storyFlow[9], region: regions[1], isBoss: false } },
  { id: 'ch-11', position: { x: 1170, y: 430 }, data: { chapter: storyFlow[10], region: regions[1], isBoss: true } },
  { id: 'ch-12', position: { x: 1450, y: 430 }, data: { chapter: storyFlow[11], region: regions[1], isBoss: true } },
  { id: 'ch-13', position: { x: 330, y: 780 }, data: { chapter: storyFlow[12], region: regions[2], isBoss: false } },
  { id: 'ch-14', position: { x: 610, y: 780 }, data: { chapter: storyFlow[13], region: regions[2], isBoss: false } },
  { id: 'ch-15', position: { x: 890, y: 780 }, data: { chapter: storyFlow[14], region: regions[2], isBoss: false } },
  { id: 'ch-16', position: { x: 1170, y: 780 }, data: { chapter: storyFlow[15], region: regions[2], isBoss: true } }
]

const edges = [
  { id: 'e1-2', source: 'ch-1', target: 'ch-2', type: 'smoothstep', animated: false, style: { stroke: '#2D5A4A', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#2D5A4A' } },
  { id: 'e2-3', source: 'ch-2', target: 'ch-3', type: 'smoothstep', animated: false, style: { stroke: '#2D5A4A', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#2D5A4A' } },
  { id: 'e3-4', source: 'ch-3', target: 'ch-4', type: 'smoothstep', animated: false, style: { stroke: '#2D5A4A', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#2D5A4A' } },
  { id: 'e4-5', source: 'ch-4', target: 'ch-5', type: 'smoothstep', animated: false, style: { stroke: '#2D5A4A', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#2D5A4A' } },
  { id: 'e5-6', source: 'ch-5', target: 'ch-6', type: 'smoothstep', animated: false, style: { stroke: '#2D5A4A', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#2D5A4A' } },
  { id: 'e6-7', source: 'ch-6', target: 'ch-7', type: 'smoothstep', animated: true, style: { stroke: '#D4AF37', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#D4AF37' } },
  { id: 'e7-8', source: 'ch-7', target: 'ch-8', type: 'smoothstep', animated: false, style: { stroke: '#8B5CF6', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#8B5CF6' } },
  { id: 'e8-9', source: 'ch-8', target: 'ch-9', type: 'smoothstep', animated: false, style: { stroke: '#8B5CF6', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#8B5CF6' } },
  { id: 'e9-10', source: 'ch-9', target: 'ch-10', type: 'smoothstep', animated: false, style: { stroke: '#8B5CF6', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#8B5CF6' } },
  { id: 'e10-11', source: 'ch-10', target: 'ch-11', type: 'smoothstep', animated: false, style: { stroke: '#8B5CF6', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#8B5CF6' } },
  { id: 'e11-12', source: 'ch-11', target: 'ch-12', type: 'smoothstep', animated: false, style: { stroke: '#8B5CF6', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#8B5CF6' } },
  { id: 'e12-13', source: 'ch-12', target: 'ch-13', type: 'smoothstep', animated: true, style: { stroke: '#D4AF37', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#D4AF37' } },
  { id: 'e13-14', source: 'ch-13', target: 'ch-14', type: 'smoothstep', animated: false, style: { stroke: '#EF4444', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#EF4444' } },
  { id: 'e14-15', source: 'ch-14', target: 'ch-15', type: 'smoothstep', animated: false, style: { stroke: '#EF4444', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#EF4444' } },
  { id: 'e15-16', source: 'ch-15', target: 'ch-16', type: 'smoothstep', animated: false, style: { stroke: '#EF4444', strokeWidth: 2 }, markerEnd: { type: 'arrowclosed', width: 15, height: 15, color: '#EF4444' } }
]

const vueFlowInstance = ref(null)

const onNodeClick = (event) => {
  const nodeId = event.node.id
  const chapterNum = parseInt(nodeId.replace('ch-', ''))
  router.push(`/chapters/${chapterNum}`)
}

const onInit = (instance) => {
  vueFlowInstance.value = instance
  setTimeout(() => {
    instance.fitView({ padding: 0.15, duration: 800 })
  }, 100)
}

const zoomIn = () => vueFlowInstance.value?.zoomIn()
const zoomOut = () => vueFlowInstance.value?.zoomOut()
const resetView = () => vueFlowInstance.value?.fitView({ padding: 0.15 })

const getRegionColor = (regionId) => {
  const colors = { village: '#10B981', castle: '#8B5CF6', island: '#EF4444' }
  return colors[regionId] || '#D4AF37'
}
</script>

<template>
  <div class="h-screen flex flex-col bg-bg-primary">
    <!-- Header -->
    <div class="h-16 border-b border-accent-gold/20 bg-bg-primary/95 backdrop-blur flex items-center justify-between px-4 flex-shrink-0">
      <div class="flex items-center gap-3">
        <Map class="w-6 h-6 text-accent-gold" />
        <h1 class="text-xl font-display text-text-primary">章节流程图</h1>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full bg-emerald-500" /><span class="text-sm text-text-secondary hidden md:inline">村庄</span></div>
        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full bg-violet-500" /><span class="text-sm text-text-secondary hidden md:inline">城堡</span></div>
        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full bg-red-500" /><span class="text-sm text-text-secondary hidden md:inline">岛屿</span></div>
      </div>
    </div>

    <!-- Vue Flow -->
    <div class="flex-1 relative">
      <VueFlow
        :nodes="nodes"
        :edges="edges"
        :default-viewport="{ x: 0, y: 0, zoom: 0.6 }"
        :min-zoom="0.3"
        :max-zoom="1.5"
        @node-click="onNodeClick"
        @init="onInit"
        class="bg-bg-primary"
      >
        <!-- Node Template -->
        <template #node-default="{ data }">
          <div class="node-wrapper">
            <div class="chapter-badge" :style="{ backgroundColor: getRegionColor(data.region?.id) }">
              {{ data.chapter.chapter }}
            </div>
            <div v-if="data.isBoss" class="boss-badge">
              <Skull class="w-3 h-3" />BOSS
            </div>
            <div class="node-card" :class="`region-${data.region?.id}`">
              <h3 class="font-display text-text-primary text-base mb-1">{{ data.chapter.title }}</h3>
              <p class="text-xs text-text-muted mb-2">{{ data.chapter.titleEn }}</p>
              <p class="text-xs text-text-secondary flex items-center gap-1">
                <Map class="w-3 h-3" />{{ data.chapter.location }}
              </p>
              <div v-if="data.chapter.boss" class="mt-2 text-xs text-red-400 font-semibold">
                Boss: {{ data.chapter.boss.nameCn }}
              </div>
            </div>
          </div>
        </template>

        <Background pattern-color="#2a2a3e" :gap="20" variant="dots" />

        <!-- Controls -->
        <Panel position="bottom-right">
          <div class="flex flex-col gap-2">
            <button @click="zoomIn" class="ctrl-btn"><ZoomIn class="w-5 h-5" /></button>
            <button @click="zoomOut" class="ctrl-btn"><ZoomOut class="w-5 h-5" /></button>
            <button @click="resetView" class="ctrl-btn"><RotateCcw class="w-5 h-5" /></button>
          </div>
        </Panel>

        <!-- Info -->
        <Panel position="top-left">
          <div class="glass-card rounded-xl p-4 max-w-[180px]">
            <div class="flex items-center gap-2 mb-2">
              <Info class="w-4 h-4 text-accent-gold" />
              <span class="text-sm font-bold text-text-primary">使用说明</span>
            </div>
            <ul class="text-xs text-text-secondary space-y-1">
              <li>• 拖拽移动视图</li>
              <li>• 滚轮缩放</li>
              <li>• 点击节点查看攻略</li>
            </ul>
          </div>
        </Panel>
      </VueFlow>
    </div>
  </div>
</template>

<style>
.node-wrapper { position: relative; cursor: pointer; transition: transform 0.2s; }
.node-wrapper:hover { transform: scale(1.05); }

.chapter-badge {
  position: absolute;
  top: -12px;
  left: -12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-family: 'Russo One', sans-serif;
  font-size: 16px;
  font-weight: bold;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  z-index: 10;
}

.boss-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  padding: 4px 8px;
  border-radius: 12px;
  background: linear-gradient(135deg, #dc2626, #ef4444);
  color: white;
  font-size: 10px;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 4px;
  box-shadow: 0 2px 8px rgba(220, 38, 38, 0.4);
  z-index: 10;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.node-card {
  width: 220px;
  padding: 16px;
  padding-top: 20px;
  border-radius: 16px;
  border: 2px solid;
  background: linear-gradient(135deg, rgba(26, 26, 46, 0.9) 0%, rgba(15, 15, 35, 0.95) 100%);
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.node-card.region-village { border-color: rgba(16, 185, 129, 0.5); }
.node-card.region-village:hover { border-color: rgba(16, 185, 129, 0.8); box-shadow: 0 8px 32px rgba(16, 185, 129, 0.2); }
.node-card.region-castle { border-color: rgba(139, 92, 246, 0.5); }
.node-card.region-castle:hover { border-color: rgba(139, 92, 246, 0.8); box-shadow: 0 8px 32px rgba(139, 92, 246, 0.2); }
.node-card.region-island { border-color: rgba(239, 68, 68, 0.5); }
.node-card.region-island:hover { border-color: rgba(239, 68, 68, 0.8); box-shadow: 0 8px 32px rgba(239, 68, 68, 0.2); }

.ctrl-btn {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(26, 26, 46, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.2);
  color: #94A3B8;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}
.ctrl-btn:hover {
  background: rgba(212, 175, 55, 0.1);
  border-color: rgba(212, 175, 55, 0.5);
  color: #D4AF37;
}

/* Force transparent background on all Vue Flow node elements - MAXIMUM SPECIFICITY */
:deep(.vue-flow__node.vue-flow__node-default),
:deep(.vue-flow__node-default.vue-flow__node),
:deep(.vue-flow__node),
:deep(.vue-flow__node-default),
:deep(.vue-flow__node > *),
:deep(.vue-flow__node > div),
:deep(.vue-flow__node-default > *),
:deep(.vue-flow__node-default > div),
:deep([class*="vue-flow__node"]) {
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  border-color: transparent !important;
  padding: 0 !important;
  box-shadow: none !important;
}

/* Target the specific white background element */
:deep(.vue-flow__node-default) {
  background: transparent !important;
  background-color: transparent !important;
}

/* Override any inline styles */
:deep(.vue-flow__node[style]),
:deep(.vue-flow__node-default[style]),
:deep(.vue-flow__node [style]),
:deep(.vue-flow__node-default [style]) {
  background: transparent !important;
  background-color: transparent !important;
}

:deep(.vue-flow__edge-path) { stroke-linecap: round; }
:deep(.vue-flow__edge.animated .vue-flow__edge-path) {
  stroke-dasharray: 5;
  animation: dashdraw 0.5s linear infinite;
}
@keyframes dashdraw {
  from { stroke-dashoffset: 10; }
  to { stroke-dashoffset: 0; }
}
</style>