<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    required: true,
  },
  note: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: 'mdi-chart-box-outline',
  },
})
</script>

<template>
  <v-card class="stat-card" rounded="xl" variant="flat">
    <v-card-text class="pa-5">
      <div class="stat-card__head">
        <div>
          <p class="stat-card__label">{{ label }}</p>
          <p class="stat-card__value">{{ value }}</p>
        </div>
        <v-avatar class="stat-card__icon" rounded="lg" size="42">
          <v-icon :icon="icon" size="20" />
        </v-avatar>
      </div>

      <p v-if="note" class="stat-card__note">{{ note }}</p>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.stat-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
}

.stat-card__head {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  justify-content: space-between;
}

.stat-card__label,
.stat-card__value,
.stat-card__note {
  margin: 0;
}

.stat-card__label {
  color: #9ca3af;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.stat-card__value {
  margin-top: 8px;
  color: #111827;
  font-size: 1.65rem;
  font-weight: 700;
}

.stat-card__note {
  margin-top: 14px;
  color: #6b7280;
}

.stat-card__icon {
  background: #f3f4f6;
  color: #111827;
}

@media (max-width: 600px) {
  .stat-card :deep(.v-card-text) {
    padding: 14px !important;
  }

  .stat-card__value {
    font-size: 1.4rem;
  }

  .stat-card__note {
    margin-top: 10px;
    font-size: 0.92rem;
  }
}
</style>
