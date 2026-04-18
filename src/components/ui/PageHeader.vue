<script setup>
defineProps({
  eyebrow: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="page-header">
    <div>
      <p v-if="eyebrow" class="page-header__eyebrow">{{ eyebrow }}</p>
      <h1 class="page-header__title">{{ title }}</h1>
      <p v-if="description" class="page-header__description">{{ description }}</p>
    </div>

    <div v-if="$slots.actions" class="page-header__actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;
}

.page-header__eyebrow,
.page-header__title,
.page-header__description {
  margin: 0;
}

.page-header__eyebrow {
  color: #9ca3af;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.page-header__title {
  margin-top: 6px;
  color: #111827;
  font-size: clamp(1.45rem, 2vw, 1.9rem);
  line-height: 1.08;
}

.page-header__description {
  margin-top: 8px;
  max-width: 64ch;
  color: #6b7280;
  line-height: 1.55;
}

.page-header__actions {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
}

@media (max-width: 900px) {
  .page-header {
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  .page-header__actions {
    width: 100%;
    justify-content: flex-start;
  }
}

@media (max-width: 600px) {
  .page-header__title {
    font-size: 1.28rem;
  }

  .page-header__description {
    font-size: 0.94rem;
    line-height: 1.55;
  }

  .page-header__actions {
    gap: 8px;
  }

  .page-header__actions :deep(.v-btn) {
    min-width: 0;
    padding-inline: 14px;
  }
}
</style>
