<script setup>
const props = defineProps({ task: Object })
const emit = defineEmits(['complete'])

function requestComplete() {
  emit('complete', props.task.id)
}
</script>

<template>
  <article>
    <h3>{{ task.title }}</h3>
    <button v-if="task.status !== 'done'" type="button" @click="requestComplete">
      完成
    </button>
  </article>
</template>
