<template>
   <div>
      <button @click="addNoteDialog.open('Добавить заметку')">Добавить заметку</button>

      <Dialog ref="addNoteDialog">
         <div>
            <EditNote v-model:title="title" v-model:todos="todos" />
            <button class="mx-auto mt-6" @click="addNote" :disabled="!title">Создать заметку</button>
         </div>
      </Dialog>
   </div>
</template>

<script setup>
import Dialog from '@/components/Dialog.vue'
import EditNote from '@/components/notes/EditNote.vue'
import { useNotesStore } from '@/stores/notes'
const notesStore = useNotesStore()

const addNoteDialog = ref(null)

const title = ref('')
const todos = ref([
   {
      id: 0,
      title: ''
   }
])
const addNote = () => {
   notesStore.addNote(title.value, todos.value.filter(todo => todo.title !== ''))
   addNoteDialog.value.close()
   title.value = ''
   todos.value = [
      {
         id: 0,
         title: '',
         value: false
      }
   ]
}
</script>