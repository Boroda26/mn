<template>
   <div class="border border-gray-200 rounded-md p-4">
      <div class="flex justify-between items-center mb-4">
         <nuxt-link :to="`/notes/${note.id}`" editable>
            <h2 class="text-lg font-semibold line-clamp-1">{{ note.title }}</h2>
         </nuxt-link>
         <RemoveNote :note="note" />
      </div>

      <div v-for="todo in someTodos" :key="todo.id" class="flex items-center gap-2">
         <label class="flex items-center gap-2">
            <input type="checkbox" v-model="todo.value" :disabled="readonly" />
            <div class="line-clamp-1">
               {{ todo.title }}
            </div>
         </label>
      </div>
   </div>
</template>

<script setup>
import RemoveNote from '@/components/notes/RemoveNote.vue'
const props = defineProps({
   note: {
      type: Object,
      required: true
   },
   readonly: {
      type: Boolean,
      default: false
   }
})

const someTodos = computed(() => {
   return props.note.todos.slice(0, 3)
})
</script>