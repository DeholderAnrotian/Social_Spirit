<template>
  <div class="flex min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 pt-20">

    <!-- 侧边导航栏 -->
    <!-- <aside class="w-80 bg-white/80 backdrop-blur-sm border-r border-gray-200/50 shadow-lg"> -->
    <aside class="transform transition-all duration-300 ease-in-out fixed md:relative z-20 w-80 bg-white/80 backdrop-blur-sm border-r border-gray-200/50 shadow-lg"
           :class="{
            'w-80 translate-x-0': sidebarOpen,
            'w-0 -translate-x-full md:translate-x-0 md:w-80': !sidebarOpen
          }">
      <!-- 返回按钮 -->
      <div class="p-6 border-b border-gray-200/50 hidden md:flex">
        <router-link to="/library"
                     class="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors duration-200 group">
          <svg class="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-200"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24">
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 19l-7-7 7-7" />
          </svg>
          <span class="font-medium">返回事件库</span>
        </router-link>
      </div>

      <!-- 事件基本信息 -->
      <div class="p-6 border-b border-gray-200/50"
           v-if="currentEvent">
        <h1 class="text-xl font-bold text-gray-800 mb-2 truncate">
          {{ currentEvent.name }}
        </h1>
        <p class="text-gray-600 text-sm leading-relaxed overflow-hidden"
           style="display: -webkit-box; -webkit-line-clamp: 3; line-clamp: 3; -webkit-box-orient: vertical;">
          {{ currentEvent.description }}
        </p>
      </div>

      <!-- 导航菜单 -->
      <nav class="p-6 space-y-2.5">
        <div class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
          分析模块
        </div>

        <button v-for="(page, index) in pages"
                :key="index"
                @click="[changePage(page), sidebarOpen = false]"
                :class="[
                  'w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 group',
                  currentPage === page
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                ]">

          <!-- 图标 -->
          <div class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
               :class="currentPage === page ? 'bg-white/20' : 'bg-gray-100 group-hover:bg-blue-100'">
            <svg v-if="page === 'eventInfo'"
                 class="w-4 h-4"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <svg v-else-if="page === 'spreadPath'"
                 class="w-4 h-4"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <svg v-else-if="page === 'audienceProfile'"
                 class="w-4 h-4"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <svg v-else-if="page === 'wordCloud'"
                 class="w-4 h-4"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
            <svg v-else-if="page === 'hotspotAnalysis'"
                 class="w-4 h-4"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>

          <!-- 文本 -->
          <div class="flex-1">
            <div class="font-medium">{{ pageLabels[page] }}</div>
            <div class="text-xs opacity-75 mt-0.5"
                 :class="currentPage === page ? 'text-white/80' : 'text-gray-500'">
              <span v-if="page === 'eventInfo'">查看事件详细信息</span>
              <span v-else-if="page === 'spreadPath'">分析传播路径图</span>
              <span v-else-if="page === 'audienceProfile'">了解用户群体特征</span>
              <span v-else-if="page === 'wordCloud'">查看关键词分布</span>
              <span v-else-if="page === 'hotspotAnalysis'">热点趋势分析</span>
            </div>
          </div>

          <!-- 箭头指示器 -->
          <svg v-if="currentPage === page"
               class="w-4 h-4 text-white/80"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24">
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </nav>
    </aside>

    <!-- 主内容区域 -->
    <main class="flex-1"
          :class="sidebarOpen ? 'overflow-hidden' : 'overflow-auto'">
      <button @click="sidebarOpen = !sidebarOpen"
              class="md:hidden fixed top-1/2 -translate-y-1/2 left-0 z-30 flex items-center justify-center h-24 w-6 bg-white rounded-r-full shadow-lg transition-colors duration-300 hover:bg-gray-100">
        <svg v-if="sidebarOpen"
             xmlns="http://www.w3.org/2000/svg"
             class="w-4 h-4 text-gray-700"
             fill="none"
             viewBox="0 0 24 24"
             stroke="currentColor">
          <!-- 向左箭头 -->
          <path stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7" />
        </svg>
        <svg v-else
             xmlns="http://www.w3.org/2000/svg"
             class="w-4 h-4 text-gray-700"
             fill="none"
             viewBox="0 0 24 24"
             stroke="currentColor">
          <!-- 向右箭头 -->
          <path stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <!-- 内容头部 -->
      <div class="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 px-8 py-6">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-2xl font-bold text-gray-800">{{ pageLabels[currentPage] }}</h2>
            <p class="text-gray-600 mt-1">
              <span v-if="currentPage === 'eventInfo'">详细了解事件的基本信息和发展历程</span>
              <span v-else-if="currentPage === 'spreadPath'">可视化展示事件在各个平台的传播路径</span>
              <span v-else-if="currentPage === 'audienceProfile'">深入分析参与讨论的用户群体特征</span>
              <span v-else-if="currentPage === 'wordCloud'">通过词云图直观展示事件关键词</span>
              <span v-else-if="currentPage === 'hotspotAnalysis'">分析事件热度变化和影响力趋势</span>
            </p>
          </div>

          <!-- 操作按钮 -->
          <div class="flex gap-2">
            <button class="px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200 flex items-center gap-2">
              <svg class="w-4 h-4"
                   fill="none"
                   stroke="currentColor"
                   viewBox="0 0 24 24">
                <path stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              分享
            </button>
            <button class="px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200 flex items-center gap-2">
              <svg class="w-4 h-4"
                   fill="none"
                   stroke="currentColor"
                   viewBox="0 0 24 24">
                <path stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              导出
            </button>
          </div>
        </div>
      </div>

      <!-- 动态组件内容 -->
      <div class="p-8">
        <div class="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden">
          <component :is="pageMap[currentPage]"
                     :event="currentEvent!"
                     class="w-full h-full min-h-[600px]">
          </component>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">

import { onBeforeMount, onMounted, ref } from 'vue'
import type { eventDetail } from '@/interfaces/event'
import { useEventStore } from '@/stores/eventStore'
import { useRoute } from 'vue-router'
const eventStore = useEventStore()
const route = useRoute()

import audienceProfile from '../components/audienceProfile.vue'
import eventInfo from '../components/eventInfo.vue'
import spreadPath from '../components/spreadPath.vue'
import wordCloud from '../components/wordCloud.vue'
import hotspotAnalysis from '../components/hotspotAnalysis.vue'

const pageMap = {
  eventInfo,
  spreadPath,
  audienceProfile,
  wordCloud,
  hotspotAnalysis
}
const pageLabels = {
  eventInfo: '事件详情',
  spreadPath: '传播路径',
  audienceProfile: '用户画像',
  wordCloud: '词云展示',
  hotspotAnalysis: '热点分析',
}

const currentEvent = ref<eventDetail>()
const currentPage = ref<keyof typeof pageMap>('eventInfo')
const pages = Object.keys(pageMap) as (keyof typeof pageMap)[]

const sidebarOpen = ref(false)

// 桌面端自动展开
onMounted(() => {
  sidebarOpen.value = window.innerWidth >= 768
})

function changePage(toPage: keyof typeof pageMap) {
  currentPage.value = toPage
}

onBeforeMount(async () => {
  await eventStore.fetchEvent(Number(route.params.id))
  currentEvent.value = eventStore.currentEvents.find(event => event.id === Number(route.params.id))
})
</script>