<template>
  <div class="p-8 space-y-8">

    <!-- 事件概览卡片 -->
    <div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl md:rounded-2xl p-4 md:p-8 border border-blue-100">
      <div class="flex flex-col sm:flex-row sm:items-start gap-4 md:gap-6">
        <!-- 图标容器 -->
        <div class="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
          <svg class="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24">
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <!-- 内容区域 -->
        <div class="flex-1 text-center sm:text-left">
          <h1 class="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2 sm:mb-3">{{ event.name }}</h1>
          <p class="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">{{ event.description }}</p>

          <!-- 事件标签 -->
          <div class="flex flex-wrap justify-center sm:justify-start gap-2 mt-3 md:mt-4">
            <span class="px-2 py-0.5 sm:px-3 sm:py-1 bg-blue-100 text-blue-700 rounded-full text-xs sm:text-sm font-medium">
              事件ID: {{ event.id }}
            </span>
            <span class="px-2 py-0.5 sm:px-3 sm:py-1 bg-purple-100 text-purple-700 rounded-full text-xs sm:text-sm font-medium">
              社会热点
            </span>
            <span class="px-2 py-0.5 sm:px-3 sm:py-1 bg-green-100 text-green-700 rounded-full text-xs sm:text-sm font-medium">
              正在跟踪
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- 统计数据网格 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-blue-600"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <div>
            <div class="text-2xl font-bold text-gray-800">12.5K</div>
            <div class="text-gray-600 text-sm">总浏览量</div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-purple-600"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
            </svg>
          </div>
          <div>
            <div class="text-2xl font-bold text-gray-800">3.2K</div>
            <div class="text-gray-600 text-sm">分享次数</div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-green-600"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
          </div>
          <div>
            <div class="text-2xl font-bold text-gray-800">856</div>
            <div class="text-gray-600 text-sm">评论数量</div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-red-600"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <div class="text-2xl font-bold text-gray-800">89%</div>
            <div class="text-gray-600 text-sm">热度指数</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 详细信息区域 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

      <!-- 事件时间线 -->
      <div class="bg-white rounded-xl p-6 border border-gray-200">
        <h3 class="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg class="w-4 h-4 text-blue-600"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          事件时间线
        </h3>

        <div class="space-y-4">
          <div class="flex gap-4">
            <div class="w-3 h-3 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <div class="font-medium text-gray-800">事件首次出现</div>
              <div class="text-gray-600 text-sm">2024年1月15日 14:30</div>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="w-3 h-3 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <div class="font-medium text-gray-800">开始广泛传播</div>
              <div class="text-gray-600 text-sm">2024年1月15日 18:45</div>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <div class="font-medium text-gray-800">达到传播高峰</div>
              <div class="text-gray-600 text-sm">2024年1月16日 10:20</div>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="w-3 h-3 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <div class="font-medium text-gray-800">当前状态</div>
              <div class="text-gray-600 text-sm">持续关注中</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 相关平台 -->
      <div class="bg-white rounded-xl p-6 border border-gray-200">
        <h3 class="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
            <svg class="w-4 h-4 text-purple-600"
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24">
              <path stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
            </svg>
          </div>
          相关平台
        </h3>

        <div class="grid grid-cols-2 gap-4">
          <div class="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
            <div class="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span class="text-white text-xs font-bold">微</span>
            </div>
            <div>
              <div class="font-medium text-gray-800">微博</div>
              <div class="text-gray-600 text-xs">主要传播源</div>
            </div>
          </div>

          <div class="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
            <div class="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <span class="text-white text-xs font-bold">微</span>
            </div>
            <div>
              <div class="font-medium text-gray-800">微信</div>
              <div class="text-gray-600 text-xs">次要传播</div>
            </div>
          </div>

          <div class="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
            <div class="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <span class="text-white text-xs font-bold">抖</span>
            </div>
            <div>
              <div class="font-medium text-gray-800">抖音</div>
              <div class="text-gray-600 text-xs">视频传播</div>
            </div>
          </div>

          <div class="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
            <div class="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
              <span class="text-white text-xs font-bold">知</span>
            </div>
            <div>
              <div class="font-medium text-gray-800">知乎</div>
              <div class="text-gray-600 text-xs">深度讨论</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 情感分析 -->
    <div class="bg-white rounded-xl p-6 border border-gray-200">
      <h3 class="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
        <div class="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
          <svg class="w-4 h-4 text-yellow-600"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24">
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        情感分析
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="text-center">
          <div class="text-3xl font-bold text-green-600 mb-2">45%</div>
          <div class="text-gray-600">正面情感</div>
          <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div class="bg-green-500 h-2 rounded-full"
                 style="width: 45%"></div>
          </div>
        </div>

        <div class="text-center">
          <div class="text-3xl font-bold text-gray-600 mb-2">35%</div>
          <div class="text-gray-600">中性情感</div>
          <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div class="bg-gray-500 h-2 rounded-full"
                 style="width: 35%"></div>
          </div>
        </div>

        <div class="text-center">
          <div class="text-3xl font-bold text-red-600 mb-2">20%</div>
          <div class="text-gray-600">负面情感</div>
          <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div class="bg-red-500 h-2 rounded-full"
                 style="width: 20%"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { type eventDetail } from '@/interfaces/event';

defineProps<{ event: eventDetail }>()
</script>