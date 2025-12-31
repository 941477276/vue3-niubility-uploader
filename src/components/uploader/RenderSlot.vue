<template>
  <div v-if="slotContent" class="custom-render-content">
    <component :is="() => slotContent" />
  </div>
  <slot v-else></slot>
</template>

<script setup>
import { computed, useSlots } from 'vue'

const props = defineProps({
  parentSlots: {
    type: Object,
    default: () => ({})
  },
  slotName: {
    type: String,
    default: ''
  },
  slotData: {
    type: Object,
    default: () => null
  }
})

const slots = useSlots()

// 计算要渲染的插槽内容
const slotContent = computed(() => {
  const { parentSlots, slotName, slotData } = props

  // 优先使用父组件传递的作用域插槽
  if (parentSlots && parentSlots[slotName]) {
    const slotFnOrContent = parentSlots[slotName]

    // 如果是函数，调用它并传递数据
    if (typeof slotFnOrContent === 'function') {
      return slotFnOrContent(slotData)
    }

    // 如果是数组（VNode），直接返回
    if (Array.isArray(slotFnOrContent)) {
      return slotFnOrContent
    }

    return slotFnOrContent
  }

  // 其次使用当前组件的默认插槽
  if (slots.default) {
    return slots.default()
  }

  return null
})
</script>
