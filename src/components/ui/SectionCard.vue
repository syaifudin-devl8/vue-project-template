<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <v-card class="section-card" rounded="xl" variant="flat">
    <v-card-item :subtitle="subtitle" :title="title">
      <template v-if="$slots.actions" #append>
        <slot name="actions" />
      </template>
    </v-card-item>
    <v-divider />
    <div class="section-card__body">
      <slot />
    </div>
  </v-card>
</template>

<style scoped>
.section-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
}

.section-card__body {
  padding: 18px;
}

@media (max-width: 600px) {
  .section-card__body {
    padding: 14px;
  }
}
</style>
