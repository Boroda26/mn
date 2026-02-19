export interface Todo {
   id: number
   title: string
   value: boolean
}
export interface Note {
   id: number
   title: string
   todos: Todo[]
}