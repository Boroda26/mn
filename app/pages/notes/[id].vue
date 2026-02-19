<template>
  <div>
    <div class="text-sm line-clamp-1 overflow-hidden">
      <nuxt-link to="/" class="">Главная</nuxt-link>
      /
      <span class="text-gray-500">{{ currentNote.title }}</span>
    </div>
    <div class="mt-4 border border-gray-200 rounded-md p-4">
      <EditNote v-model:title="currentNote.title" v-model:todos="currentNote.todos" />

      <div class="flex flex-col md:flex-row justify-center gap-2 mt-6">
        <button @click="saveNote" :disabled="isEdit">Сохранить</button>

        <button @click="cancelEdit" :disabled="isEdit">Отменить редактирование</button>
        <Dialog ref="dialog" isConfirm>
          Отменить редактирование?
        </Dialog>
        <RemoveNote :note="currentNote" redirect />
      </div>
    </div>
  </div>
</template>

<script setup>
import Dialog from '@/components/Dialog.vue'
import EditNote from '@/components/notes/EditNote.vue'
import RemoveNote from '@/components/notes/RemoveNote.vue'
import { useNotesStore } from '@/stores/notes'
const notesStore = useNotesStore()
const { id } = useRoute().params
const dialog = ref(null)
const currentNote = ref({})

onMounted(() => {
  notesStore.getNote(Number(id))
  currentNote.value = JSON.parse(JSON.stringify(notesStore.note))
})

const saveNote = () => {
  currentNote.value.todos = currentNote.value.todos.filter(todo => todo.title !== '')
  notesStore.updateNote(currentNote.value)
  currentNote.value = JSON.parse(JSON.stringify(notesStore.note))
}

const isEdit = computed(() => {
  return JSON.stringify(notesStore.note) === JSON.stringify(currentNote.value)
})

const cancelEdit = async () => {
  const confirmed = await dialog.value.open('Вы уверены, что хотите отменить редактирование?')
  if (confirmed) {
    currentNote.value = JSON.parse(JSON.stringify(notesStore.note))
  }
}
</script>