import {defineStore} from 'pinia'
import {computed, ref} from 'vue'
import axios from 'axios'

export const useCounterStore = defineStore('counter', () => {
  // 定义数据(state)
  const count = ref(0)
  const API_URL = 'http://geek.itheima.net/v1_0/channels'
  // 定义修改数据的方法
  const increment = () => {
    count.value++
  }
  // 定义getter计算属性
  const doubleCount = computed(() => count.value * 2)
  // 定义action异步方法
  const list = ref([])
  const getList = async () => {
    const res = await axios.get(API_URL)
    list.value = res.data.data.channels
  }
  // 以对象的方式return供给组件使用
  return { count, doubleCount, list, increment, getList }
})
