<template>
  <RouterLink :to="`/event/${event.id}`"
              class="group block bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-gray-100 w-full max-w-md">

    <!-- 卡片头部渐变装饰 -->
    <div class="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

    <!-- 卡片内容 -->
    <div class="p-6">
      <!-- 事件标题 -->
      <h2
          class="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-200 truncate">
        {{ event.name }}
      </h2>

      <!-- 事件描述 -->
      <p class="text-gray-600 text-sm leading-relaxed mb-4 overflow-hidden"
         style="display: -webkit-box; -webkit-line-clamp: 3; line-clamp: 3; -webkit-box-orient: vertical;">
        {{ event.description }}
      </p>

      <!-- 底部信息栏 -->
      <div class="flex items-center justify-between">
        <!-- 热度指示器 -->
        <div class="flex items-center gap-1">
          <div class="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span class="text-xs text-gray-500">热门</span>
        </div>

        <!-- 查看详情箭头 -->
        <div class="flex items-center text-blue-500 group-hover:text-blue-600 transition-colors duration-200">
          <span class="text-sm font-medium">查看详情</span>
          <svg class="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-200"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24">
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>

    <!-- 悬停效果光晕 -->
    <div class="absolute inset-0 -z-10 
            bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-pink-400/10
            opacity-0 group-hover:opacity-100
            transition-opacity duration-200 rounded-2xl">
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { type eventOverview } from '../interfaces/event.ts'

defineProps<{ event: eventOverview }>()
</script>