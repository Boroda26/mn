<template>
   <div class="flex flex-col gap-4">
      <div>
         <label for="todoTitle">Название задачи:</label>
         <input type="text" id="todoTitle" v-model="titleModel" />
      </div>
      <div>
         <label>Задачи:</label>
         <div v-for="todo in props.todos" :key="todo.id" class="flex items-center gap-2 mb-2">
            <input type="checkbox" v-model="todo.value" />
            <input type="text" v-model="todo.title" :key="todo.id" />
            <button @click.prevent="removeTodo(todo.id)" :disabled="props.todos.length === 1">
               Удалить
            </button>
         </div>
         <button @click.prevent="addTodo">Добавить пункт</button>
      </div>
   </div>
</template>

<script setup>
const props = defineProps({
   title: {
      type: String,
      required: true
   },
   todos: {
      type: Array,
      required: true
   }
})

const emit = defineEmits(['update:title', 'update:todos'])

const titleModel = computed({
   get: () => props.title,
   set: (value) => emit('update:title', value)
})

const addTodo = () => {
   emit('update:todos', [
      ...props.todos,
      { id: Date.now(), title: '' }
   ])
}
const removeTodo = (id) => {
   emit('update:todos', props.todos.filter(todo => todo.id !== id))
}
</script>
