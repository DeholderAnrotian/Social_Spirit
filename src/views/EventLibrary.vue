<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 pt-20">

    <!-- 页面头部 -->
    <div class="bg-white/80 backdrop-blur-sm border-b border-gray-200/50">
      <div class="container mx-auto px-4 py-8">
        <div class="text-center">
          <h1
              class="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            热点事件库
          </h1>
          <p class="text-gray-600 text-lg max-w-2xl mx-auto">
            探索最新的社会热点事件，深入了解事件发展趋势和影响力分析
          </p>
        </div>

        <!-- 搜索栏 -->
        <div class="flex gap-4 items-center justify-center mt-8 max-w-2xl mx-auto">
          <!-- 搜索框 -->
          <div class="relative flex-1">
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text"
                   v-model="searchQuery"
                   placeholder="搜索热点事件..."
                   @input="handleSearch"
                   @keyup.enter="handleSearch"
                   class="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm text-gray-900">
          </div>

          <!-- 搜索按钮 -->
          <button @click="handleSearch"
                  class="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-2xl hover:shadow-lg transition-all duration-200 hover:scale-105 flex items-center gap-2">
            <svg class="w-6 h-6"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            搜索
          </button>

          <!-- 清除按钮 -->
          <button v-if="searchQuery"
                  @click="clearSearch"
                  class="px-4 py-3 bg-white/80 backdrop-blur-sm text-gray-700 font-medium rounded-2xl border border-gray-200 hover:border-red-300 hover:text-red-600 hover:shadow-lg transition-all duration-200 hover:scale-105">
            <svg class="w-4 h-4"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- 事件列表 -->
    <div class="container mx-auto px-4 py-12">

      <!-- 搜索结果统计 -->
      <div v-if="searchQuery"
           class="mb-6">
        <p class="text-gray-600 text-center">
          搜索 "<span class="font-semibold text-blue-600">{{ searchQuery }}</span>"
          共找到 <span class="font-semibold text-purple-600">{{ filteredEvents.length }}</span> 个相关事件
        </p>
      </div>

      <!-- 加载状态 -->
      <div v-if="eventStore.events.length === 0"
           class="text-center py-16">
        <div
             class="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
          <svg class="w-8 h-8 text-white"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24">
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">正在加载事件数据...</h3>
        <p class="text-gray-600">请稍候，我们正在为您获取最新的热点事件</p>
      </div>

      <!-- 事件网格 -->
      <div v-else-if="filteredEvents.length > 0"
           class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <EventCard v-for="event in filteredEvents"
                   :key="event.id"
                   :event="event"
                   class="mx-auto" />
      </div>

      <!-- 搜索无结果状态 -->
      <div v-else-if="searchQuery && filteredEvents.length === 0"
           class="text-center py-16">
        <div class="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <svg class="w-12 h-12 text-gray-400"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24">
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">未找到相关事件</h3>
        <p class="text-gray-600 mb-6">没有找到与 "{{ searchQuery }}" 相关的事件，请尝试其他关键词</p>
        <button @click="clearSearch"
                class="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-2xl hover:shadow-lg transition-all duration-200 hover:scale-105">
          清除搜索
        </button>
      </div>

      <!-- 空状态 -->
      <div v-else-if="!searchQuery && eventStore.events.length === 0"
           class="text-center py-16">
        <div class="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <svg class="w-12 h-12 text-gray-400"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24">
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">暂无事件数据</h3>
        <p class="text-gray-600 mb-6">目前还没有热点事件，请稍后再来查看</p>
        <button @click="eventStore.fetchEvents"
                class="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-2xl hover:shadow-lg transition-all duration-200 hover:scale-105">
          刷新页面
        </button>
      </div>

      <!-- 加载更多按钮 -->
      <div v-if="filteredEvents.length > 0 && !searchQuery"
           class="text-center mt-12">
        <button @click="eventStore.fetchEvents"
                class="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-700 font-medium rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 hover:scale-105 flex items-center gap-2 mx-auto">
          <svg class="w-5 h-5"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24">
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          加载更多事件
        </button>
      </div>
    </div>
  </div>

  <!-- <input type="text"
         v-model="searchQuery"
         placeholder="测试输入..."
         class="border p-2" />
  <p>输入内容：{{ searchQuery }}</p>
 -->

</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useEventStore } from '../stores/eventStore'
import EventCard from '../components/eventCard.vue'

const eventStore = useEventStore()
const searchQuery = ref('')

// 计算属性：根据搜索关键词过滤事件
const filteredEvents = computed(() => {
  if (!searchQuery.value.trim()) {
    return eventStore.events
  }

  const query = searchQuery.value.trim().toLowerCase()
  return eventStore.events.filter(event => {
    // 在事件名称和描述中搜索
    const nameMatch = event.name.toLowerCase().includes(query)
    const descriptionMatch = event.description.toLowerCase().includes(query)
    return nameMatch || descriptionMatch
  })
})

// 搜索处理函数
const handleSearch = () => {
  // 搜索逻辑已在computed属性中实现，这里可以添加其他搜索相关逻辑
  console.log('搜索关键词:', searchQuery.value)
}

// 清除搜索
const clearSearch = () => {
  searchQuery.value = ''
}

onMounted(async () => {
  await eventStore.fetchEvents()
})
</script>
