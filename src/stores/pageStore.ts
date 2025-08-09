import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const currentPage = ref("Home")

  function changePage(toPage: string) {
    currentPage.value = toPage
  }

  return { currentPage, changePage }
})
