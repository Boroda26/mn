import type { Note, Todo } from '@/types/types'

export const useNotesStore = defineStore('notes', {
   state: () => ({
      notes: [] as Note[],
      note: {} as Note,
   }),
   actions: {
      saveState() {
         localStorage.setItem('notes', JSON.stringify(this.notes))
      },
      loadState() {
         this.notes = JSON.parse(localStorage.getItem('notes') || '[]') as Note[]
      },
      getNotes() {
         this.loadState()
      },
      getNote(id: number) {
         this.loadState()
         this.note = this.notes.find(note => note.id === id) as Note
      },
      addNote(title: string, todos: Todo[]) {
         this.notes.push({
            title: title,
            id: Date.now(),
            todos: todos as Todo[]
         })
         this.saveState()
      },
      removeNote(id: number) {
         this.notes = this.notes.filter(note => note.id !== id)
         this.saveState()
      },
      updateNote(note: Note) {
         this.note = note as Note
         this.notes = this.notes.map(n => n.id === note.id ? note : n)
         this.saveState()
      }
   },
})
