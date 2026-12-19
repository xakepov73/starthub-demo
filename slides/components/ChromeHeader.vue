<script setup>
defineProps({
  index: {
    type: String,
    default: '',
  },
  section: {
    type: String,
    default: '',
  },
  dark: {
    type: Boolean,
    default: false,
  },
  partner: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <header class="ch-topbar" :class="{ 'ch-topbar--dark': dark }">
    <div class="ch-logo">
      <span class="ch-logo__mark" aria-hidden="true" />
      <span class="ch-logo__name">Капитал Хаб</span>
    </div>

    <div v-if="partner" class="ch-partner">
      <span class="ch-partner__label">Банк-партнёр</span>
      <span class="ch-partner__value">{{ partner }}</span>
    </div>

    <div v-else class="ch-sectionnav">
      <span class="ch-sectionnav__index">{{ index }}<em>/ 08</em></span>
      <span class="ch-sectionnav__rule" />
      <span class="ch-sectionnav__name">{{ section }}</span>
    </div>
  </header>
</template>
