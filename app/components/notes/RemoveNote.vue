<template>
   <button @click="removeNote" class="danger whitespace-nowrap">Удалить заметку</button>
   <Dialog ref="dialog" isConfirm>
      Удалить заметку?
   </Dialog>
</template>

<script setup>
import Dialog from '@/components/Dialog.vue'
import { useNotesStore } from '@/stores/notes'
const notesStore = useNotesStore()
const props = defineProps({
   note: {
      type: Object,
      required: true
   },
   redirect: {
      type: Boolean,
      default: false
   }
})
const dialog = ref(null)
async function removeNote() {
   const confirmed = await dialog.value.open('Вы уверены, что хотите удалить заметку?')
   if (confirmed) {
      notesStore.removeNote(props.note.id)
      if (props.redirect) {
         navigateTo('/')
      }
   }
}
</script>