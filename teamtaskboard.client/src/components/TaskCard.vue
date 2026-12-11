<script setup>
const props = defineProps({ task: Object })
const emit = defineEmits(['complete', 'edit'])

function requestComplete() {
  emit('complete', props.task.id)
}

function requestEdit() {
  emit('edit', props.task.id)
}
</script>

<template>
  <article>
    <h3><button type="button" @click="requestEdit">{{ task.title }}</button></h3>
    <button v-if="task.status !== 'done'" type="button" @click="requestComplete">
      完成
    </button>
  </article>
</template>
