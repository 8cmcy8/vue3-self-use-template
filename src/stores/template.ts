import { defineStore } from 'pinia'
import { ref } from 'vue'

export const templateStore = defineStore('templateStore', () => {
  const count = ref(1)
  const increment = () => {
    count.value++
  }
  const decrement = () => {
    if (count.value > 0) {
      count.value--
    }
  }

  return { count, increment, decrement }
})
