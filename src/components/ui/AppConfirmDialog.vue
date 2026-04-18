<script setup>
const isOpen = defineModel({ type: Boolean, default: false })

defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  confirmText: {
    type: String,
    default: 'Confirm',
  },
  cancelText: {
    type: String,
    default: 'Cancel',
  },
  confirmColor: {
    type: String,
    default: '#111827',
  },
})

const emit = defineEmits(['confirm'])
</script>

<template>
  <v-dialog v-model="isOpen" max-width="420">
    <v-card class="dialog-card" rounded="xl" variant="flat">
      <v-card-item :title="title" />
      <v-card-text class="pt-0 text-medium-emphasis">
        {{ description }}
      </v-card-text>
      <v-card-actions class="px-6 pb-5">
        <v-spacer />
        <v-btn rounded="lg" variant="text" @click="isOpen = false">{{ cancelText }}</v-btn>
        <v-btn :color="confirmColor" rounded="lg" variant="flat" @click="emit('confirm')">
          {{ confirmText }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.dialog-card {
  border: 1px solid #e5e7eb;
}
</style>
