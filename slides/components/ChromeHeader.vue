<script setup>
defineProps({ section: String, index: String })
</script>

<template>
  <header class="ch-topbar">
    <div class="ch-logo"><img src="/brand.svg" alt="" />СтартХаб</div>
    <div class="ch-label">{{ section }}</div>
    <div class="ch-page" v-if="index">{{ index }} <span>/ {{ String($slidev.nav.total).padStart(2, '0') }}</span></div>
  </header>
</template>
