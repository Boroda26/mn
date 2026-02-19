<template>
   <dialog ref="dialog" @close="handleClose">
      <form method="dialog">
         <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-semibold">
               {{ isConfirm ? 'Подтвердите действие' : title }}
            </h3>
            <div class="block w-4 h-4 cursor-pointer" @click="close">
               <svg class="fill-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
                  <path
                     d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z" />
               </svg>
            </div>
         </div>
         <div>
            <slot></slot>
         </div>
         <menu v-if="isConfirm" class="flex justify-center gap-2 mt-6">
            <button value="ok" autofocus>Подтвердить</button>
            <button value="cancel">Отмена</button>
         </menu>
      </form>
   </dialog>
</template>

<script setup>
defineProps({
   isConfirm: {
      type: Boolean,
      default: false
   }
})
const dialog = ref(null)
const title = ref(null)
let resolver = null

const open = (titleText) => {
   title.value = titleText
   dialog.value.showModal()
   return new Promise(resolve => {
      resolver = resolve
   })
}

const handleClose = () => {
   const result = dialog.value.returnValue === 'ok'
   resolver?.(result)
}
const close = () => {
   dialog.value.close()
}
defineExpose({ open, close })
</script>