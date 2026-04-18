<script setup>
defineProps({
  headers: {
    type: Array,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
  keyField: {
    type: String,
    default: 'id',
  },
  emptyText: {
    type: String,
    default: 'No data available.',
  },
  minWidth: {
    type: [Number, String],
    default: 880,
  },
})
</script>

<template>
  <div class="data-table-shell">
    <div v-if="$slots.toolbar" class="data-table-shell__toolbar">
      <slot name="toolbar" />
    </div>

    <div class="table-wrapper" :style="{ '--table-min-width': `${minWidth}px` }">
    <v-table class="data-table">
      <thead>
        <tr>
          <th v-for="header in headers" :key="header.key" :class="header.align">
            {{ header.label }}
          </th>
        </tr>
      </thead>
      <tbody v-if="items.length">
        <tr v-for="item in items" :key="item[keyField]">
          <td v-for="header in headers" :key="header.key" :class="header.align">
            <slot :name="`cell-${header.key}`" :item="item">
              {{ item[header.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
      <tbody v-else>
        <tr>
          <td :colspan="headers.length" class="data-table__empty">{{ emptyText }}</td>
        </tr>
      </tbody>
    </v-table>
    </div>

    <div v-if="$slots.footer" class="data-table-shell__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.data-table-shell {
  border: 1px solid #eef2f7;
  border-radius: 18px;
  overflow: hidden;
  background: #ffffff;
}

.data-table-shell__toolbar,
.data-table-shell__footer {
  padding: 14px 16px;
  background: #fcfcfd;
}

.data-table-shell__toolbar {
  border-bottom: 1px solid #eef2f7;
}

.data-table-shell__footer {
  border-top: 1px solid #eef2f7;
}

.table-wrapper {
  overflow-x: auto;
  min-width: 0;
}

.data-table {
  min-width: var(--table-min-width);
}

.data-table :deep(th) {
  color: #9ca3af;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  background: #fcfcfd;
}

.data-table :deep(td) {
  color: #374151;
  white-space: nowrap;
}

.data-table :deep(tbody tr:hover) {
  background: #fafafa;
}

.data-table__empty {
  color: #9ca3af;
  text-align: center;
  padding: 28px 14px;
}

.right {
  text-align: right;
}

.center {
  text-align: center;
}

@media (max-width: 600px) {
  .data-table-shell__toolbar,
  .data-table-shell__footer {
    padding: 12px;
  }
}
</style>
