<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router';
import { ref } from 'vue';
import HomeIcon from '@/components/icons/homeIcon.vue'
import LibraryIcon from '@/components/icons/libraryIcon.vue'
import MenuIcon from '@/components/icons/menuIcon.vue'
import CloseIcon from '@/components/icons/closeIcon.vue'
const route = useRoute();
const mobileMenuOpen = ref(false);

type NavItem = {
  path: string
  name: string
  icon: any
  activePaths?: string[]
}

const navItems: NavItem[] = [
  {
    path: '/',
    name: '主页',
    icon: HomeIcon,
  },
  {
    path: '/library',
    name: '事件库',
    icon: LibraryIcon,
    activePaths: ['/library', '/event']
  }
]

const isActive = (item: NavItem) => {
  if (item.activePaths) {
    return item.activePaths.some(path => route.path.startsWith(path))
  }
  return route.path === item.path
}

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};
</script>

<template>
  <!-- 固定导航栏 -->
  <header
          class="navbar fixed top-0 left-0 w-full bg-white/95 backdrop-blur-lg border-b border-gray-200/50 px-4 lg:px-8 py-3 z-50 shadow-sm">

    <div class="container mx-auto flex items-center justify-between">
      <!-- Logo区域 -->
      <div class="flex items-center gap-3">
        <div class="avatar">
          <div
               class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
            <img alt="Logo"
                 src="./components/icons/mainIcon.png"
                 class="w-8 h-8 rounded-lg" />
          </div>
        </div>
        <div>
          <span class="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            社会热点分析平台
          </span>
          <div class="text-xs text-gray-500 font-medium">Social Analytics Platform</div>
        </div>
      </div>

      <!-- 桌面端导航 -->
      <nav class="hidden md:flex items-center gap-1">
        <RouterLink v-for="item in navItems"
                    :key="item.path"
                    :to="item.path"
                    :class="[
                      'px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center gap-2',
                      isActive(item)
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    ]">
          <component :is="item.icon"
                     class="w-6 h-6" />
          {{ item.name }}
        </RouterLink>
      </nav>
      <!-- 移动端导航按钮 -->
      <button @click="toggleMobileMenu"
              class="md:hidden p-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors">
        <component :is="mobileMenuOpen ? CloseIcon : MenuIcon"
                   class="w-6 h-6" />
      </button>
    </div>
    <!-- 移动端导航菜单 -->
    <Transition name="slide-down">
      <div v-if="mobileMenuOpen"
           class="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg border-b border-gray-200/50 shadow-lg">
        <nav class="container mx-auto px-4 py-4 space-y-2">
          <RouterLink v-for="item in navItems"
                      :key="item.path"
                      :to="item.path"
                      @click="mobileMenuOpen = false"
                      :class="[
                        'block px-4 py-3 rounded-xl font-medium transition-all duration-200',
                        isActive(item)
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                          : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                      ]">
            <div class="flex items-center gap-3">
              <component :is="item.icon"
                         class="w-6 h-6" />
              {{ item.name }}
            </div>
          </RouterLink>
        </nav>
      </div>
    </Transition>

  </header>

  <!-- 主内容区域 -->
  <main>
    <RouterView />
  </main>
</template>
<style>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}
</style>