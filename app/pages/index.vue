<template>
  <div>
    <header class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-semibold">Заметки</h1>
      <AddNote />
    </header>

    <div v-if="notesStore.notes.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Note v-for="note in notesStore.notes" :key="note.id" :note="note" :readonly="true" />
    </div>

    <div v-else class="text-center text-gray-500 py-10">
      Заметок нет
    </div>
  </div>
</template>

<script setup>
import Note from '@/components/notes/Note.vue'
import AddNote from '@/components/notes/AddNote.vue'
import { useNotesStore } from '@/stores/notes'
const notesStore = useNotesStore()

onMounted(() => {
  notesStore.getNotes()
})
</script>